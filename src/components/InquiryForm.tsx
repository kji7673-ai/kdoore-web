'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';

export const INQUIRY_CATEGORIES = [
  '건물종합관리(FM)',
  '경비·보안/CCTV',
  '환경미화·소독방역',
  '저수조 청소',
  '근로자파견',
  '장애인표준사업장·부담금 감면',
  '두레몰 납품',
  '기타 문의',
] as const;

export type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number];

export interface InquiryPrefill {
  category: string;
  subject: string;
  message: string;
}

export interface InquiryFormProps {
  prefill: InquiryPrefill | null;
  prefillVersion: number;
}

type FieldName = 'name' | 'contact' | 'email' | 'subject' | 'message' | 'privacy';

type FieldErrors = Partial<Record<FieldName, string>>;

interface SubmittedReceipt {
  id?: string | number;
  category: InquiryCategory;
  name: string;
  contact: string;
  email?: string;
  subject: string;
}

const CONTACT_PATTERN = /^[0-9+\-\s()]{8,20}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normalizeCategory(raw: string): InquiryCategory {
  const found = INQUIRY_CATEGORIES.find((cat) => cat === raw);
  return found ?? '기타 문의';
}

function validateField(
  field: FieldName,
  values: {
    name: string;
    contact: string;
    email: string;
    subject: string;
    message: string;
    privacy: boolean;
  }
): string | undefined {
  switch (field) {
    case 'name': {
      if (!values.name.trim()) {
        return '이름 또는 회사명을 입력해 주세요.';
      }
      return undefined;
    }
    case 'contact': {
      const trimmed = values.contact.trim();
      if (!trimmed) {
        return '연락처를 입력해 주세요.';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (!CONTACT_PATTERN.test(trimmed) || digits.length < 8) {
        return '올바른 연락처 형식으로 입력해 주세요. (예: 010-1234-5678 또는 02-2668-0311)';
      }
      return undefined;
    }
    case 'email': {
      const trimmed = values.email.trim();
      if (trimmed && !EMAIL_PATTERN.test(trimmed)) {
        return '올바른 이메일 형식으로 입력해 주세요. (예: name@company.co.kr)';
      }
      return undefined;
    }
    case 'subject': {
      if (!values.subject.trim()) {
        return '문의 제목을 입력해 주세요.';
      }
      return undefined;
    }
    case 'message': {
      if (!values.message.trim()) {
        return '문의 내용을 입력해 주세요.';
      }
      return undefined;
    }
    case 'privacy': {
      if (!values.privacy) {
        return '개인정보 수집 및 이용 동의에 체크해 주세요.';
      }
      return undefined;
    }
  }
}

export default function InquiryForm({
  prefill,
  prefillVersion,
}: InquiryFormProps) {
  const uid = useId();
  const headingId = `${uid}-heading`;

  const nameRef = useRef<HTMLInputElement | null>(null);
  const contactRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const subjectRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const privacyRef = useRef<HTMLInputElement | null>(null);

  const [category, setCategory] = useState<InquiryCategory>('건물종합관리(FM)');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [privacy, setPrivacy] = useState(false);

  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitSummaryError, setSubmitSummaryError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [prefillNotice, setPrefillNotice] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<SubmittedReceipt | null>(
    null
  );

  // Sync chat-to-form handoff every time prefillVersion increments
  useEffect(() => {
    if (prefillVersion <= 0 || !prefill) return;

    const nextCategory = normalizeCategory(prefill.category);
    setCategory(nextCategory);
    setSubject(prefill.subject);
    setMessage(prefill.message);
    setSubmittedReceipt(null);
    setServerError(null);
    setSubmitSummaryError(null);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.subject;
      delete next.message;
      return next;
    });
    setPrefillNotice(
      `채팅방 안내 내용('[${nextCategory}]')이 상담 폼에 자동 반영되었습니다. 이름/회사명과 연락처를 확인하신 뒤 접수해 주세요.`
    );

    const timer = window.setTimeout(() => {
      if (!nameRef.current?.value.trim()) {
        nameRef.current?.focus({ preventScroll: true });
      } else if (!contactRef.current?.value.trim()) {
        contactRef.current?.focus({ preventScroll: true });
      } else if (!prefill.subject.trim()) {
        subjectRef.current?.focus({ preventScroll: true });
      } else if (!prefill.message.trim()) {
        messageRef.current?.focus({ preventScroll: true });
      } else {
        nameRef.current?.focus({ preventScroll: true });
      }
    }, 220);

    return () => window.clearTimeout(timer);
  }, [prefillVersion, prefill]);

  const currentValues = { name, contact, email, subject, message, privacy };

  const handleFieldBlur = (field: FieldName) => {
    const val = currentValues[field];
    const hasContent =
      typeof val === 'string' ? val.trim().length > 0 : Boolean(val);
    if (!touched[field] && !hasContent) return;

    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateField(field, currentValues);
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) next[field] = fieldError;
      else delete next[field];
      return next;
    });
  };

  const clearOrRevalidateOnChange = (
    field: FieldName,
    nextValues: typeof currentValues
  ) => {
    if (!errors[field]) return;
    const fieldError = validateField(field, nextValues);
    if (!fieldError) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const focusFirstInvalidField = (nextErrors: FieldErrors) => {
    if (nextErrors.name) {
      nameRef.current?.focus();
    } else if (nextErrors.contact) {
      contactRef.current?.focus();
    } else if (nextErrors.email) {
      emailRef.current?.focus();
    } else if (nextErrors.subject) {
      subjectRef.current?.focus();
    } else if (nextErrors.message) {
      messageRef.current?.focus();
    } else if (nextErrors.privacy) {
      privacyRef.current?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setServerError(null);

    const fieldsToCheck: FieldName[] = [
      'name',
      'contact',
      'email',
      'subject',
      'message',
      'privacy',
    ];
    const nextErrors: FieldErrors = {};
    for (const field of fieldsToCheck) {
      const err = validateField(field, currentValues);
      if (err) nextErrors[field] = err;
    }

    if (Object.keys(nextErrors).length > 0) {
      setTouched({
        name: true,
        contact: true,
        email: true,
        subject: true,
        message: true,
        privacy: true,
      });
      setErrors(nextErrors);
      setSubmitSummaryError(
        '필수 입력 항목 또는 입력 형식을 다시 확인해 주세요.'
      );
      focusFirstInvalidField(nextErrors);
      return;
    }

    setSubmitSummaryError(null);
    setErrors({});
    setSubmitting(true);

    const trimmedSubject = subject.trim();
    const formattedSubject = trimmedSubject.startsWith('[')
      ? trimmedSubject
      : `[${category}] ${trimmedSubject}`;

    const payload: {
      name: string;
      contact: string;
      email?: string;
      subject: string;
      message: string;
    } = {
      name: name.trim(),
      contact: contact.trim(),
      subject: formattedSubject,
      message: message.trim(),
    };

    const trimmedEmail = email.trim();
    if (trimmedEmail) {
      payload.email = trimmedEmail;
    }

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        const apiMessage =
          typeof data?.errors?.[0]?.message === 'string'
            ? data.errors[0].message
            : typeof data?.message === 'string'
              ? data.message
              : null;
        setServerError(
          apiMessage
            ? `문의 접수 중 오류가 발생했습니다: ${apiMessage}`
            : '문의 접수 중 서버 오류가 발생했습니다. 잠시 후 다시 시도하거나 대표전화(02-2668-0311)로 연락해 주세요.'
        );
        return;
      }

      setSubmittedReceipt({
        id: data?.doc?.id ?? data?.id,
        category,
        name: payload.name,
        contact: payload.contact,
        email: payload.email,
        subject: formattedSubject,
      });
      setPrefillNotice(null);
    } catch {
      setServerError(
        '네트워크 연결 오류로 문의를 전송하지 못했습니다. 입력하신 내용은 유지되어 있으니 잠시 후 다시 시도해 주세요.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setCategory('건물종합관리(FM)');
    setName('');
    setContact('');
    setEmail('');
    setSubject('');
    setMessage('');
    setPrivacy(false);
    setTouched({});
    setErrors({});
    setSubmitSummaryError(null);
    setServerError(null);
    setPrefillNotice(null);
    setSubmittedReceipt(null);
    window.setTimeout(() => nameRef.current?.focus(), 50);
  };

  const baseInputClass =
    'mt-1.5 w-full min-w-0 min-h-[48px] rounded-xl border bg-white px-4 py-3 text-base text-[#1A202C] placeholder:text-apple-ink-muted-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]';

  if (submittedReceipt) {
    return (
      <section
        aria-labelledby={`${uid}-success-heading`}
        data-testid="inquiry-success-card"
        className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-[0_8px_30px_rgba(10,37,64,0.06)] sm:p-10"
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
              INQUIRY RECEIVED
            </p>
            <h2
              id={`${uid}-success-heading`}
              className="mt-1 text-2xl font-bold text-[#0A2540]"
            >
              상담 문의가 정상적으로 접수되었습니다
            </h2>
            <p className="mt-1 text-sm text-[#4A5568]">
              담당 부서에서 확인 후 영업일 기준 신속히 연락드리겠습니다.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] p-5 text-sm sm:grid-cols-2">
          {submittedReceipt.id !== undefined && (
            <div>
              <dt className="text-xs font-semibold text-[#4A5568]">접수 번호</dt>
              <dd className="mt-0.5 font-mono font-bold text-[#0A2540]">
                #{String(submittedReceipt.id)}
              </dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-semibold text-[#4A5568]">상담 분야</dt>
            <dd className="mt-0.5 font-semibold text-[#0055CC]">
              {submittedReceipt.category}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-[#4A5568]">이름 / 회사명</dt>
            <dd className="mt-0.5 font-semibold text-[#0A2540]">
              {submittedReceipt.name}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-[#4A5568]">연락처</dt>
            <dd className="mt-0.5 font-semibold text-[#0A2540]">
              {submittedReceipt.contact}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold text-[#4A5568]">문의 제목</dt>
            <dd className="mt-0.5 font-semibold text-[#0A2540]">
              {submittedReceipt.subject}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleResetForm}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#0055CC] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#003D99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            새 문의 작성하기
          </button>
          <a
            href="tel:02-2668-0311"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#CBD5E0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:border-[#0055CC] hover:text-[#0055CC]"
          >
            긴급 전화 상담 02-2668-0311
          </a>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby={headingId}
      data-testid="inquiry-form-section"
      className="rounded-2xl border border-[#d0dae8] bg-white p-5 shadow-[0_8px_30px_rgba(10,37,64,0.06)] sm:p-10"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0055CC]">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>ONLINE CONSULTATION FORM</span>
          </div>
          <h2
            id={headingId}
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl"
          >
            온라인 상담 · 견적 접수
          </h2>
          <p className="mt-1.5 text-sm text-[#4A5568]">
            필수 항목(<span className="text-red-600">*</span>)을 작성해 주시면 담당 전문가가 확인 후
            맞춤 제안 및 현장 방문 일정을 안내해 드립니다.
          </p>
        </div>
      </div>

      {prefillNotice && (
        <div
          role="status"
          aria-live="polite"
          data-testid="inquiry-prefill-notice"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#0055CC]/25 bg-[#EBF8FF] px-4 py-3 text-xs font-medium leading-relaxed text-[#0A2540] sm:text-sm"
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#0055CC]" aria-hidden="true" />
          <span>{prefillNotice}</span>
        </div>
      )}

      {submitSummaryError && (
        <div
          role="alert"
          data-testid="inquiry-validation-summary"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-semibold text-red-900 sm:text-sm"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{submitSummaryError}</span>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          data-testid="inquiry-server-error"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-semibold text-red-900 sm:text-sm"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        aria-labelledby={headingId}
        method="POST"
        action="/api/inquiries"
        noValidate
        className="space-y-6"
      >
        {/* Category Selector Chips */}
        <fieldset className="rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] p-4 sm:p-5">
          <legend className="px-1 text-sm font-bold text-[#0A2540]">
            상담 분야 선택
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {INQUIRY_CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] sm:text-[13px] ${
                    selected
                      ? 'border-[#0055CC] bg-[#0055CC] text-white shadow-2xs'
                      : 'border-[#CBD5E0] bg-white text-[#1A365D] hover:border-[#0055CC] hover:text-[#0055CC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Name & Contact */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor={`${uid}-name`}
              className="block text-sm font-bold text-[#0A2540]"
            >
              이름 / 회사명{' '}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={nameRef}
              id={`${uid}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={name}
              onChange={(e) => {
                const nextVal = e.target.value;
                setName(nextVal);
                clearOrRevalidateOnChange('name', { ...currentValues, name: nextVal });
              }}
              onBlur={() => handleFieldBlur('name')}
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? `${uid}-name-error` : undefined}
              placeholder="예: 홍길동 / (주)케이두레"
              className={`${baseInputClass} ${
                errors.name
                  ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                  : 'border-[#CBD5E0] focus:border-[#0055CC]'
              }`}
            />
            {errors.name && (
              <p
                id={`${uid}-name-error`}
                role="alert"
                className="mt-1.5 text-xs font-semibold text-red-700"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label
              htmlFor={`${uid}-contact`}
              className="block text-sm font-bold text-[#0A2540]"
            >
              연락처{' '}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <span id={`${uid}-contact-hint`} className="mt-0.5 block text-xs text-[#4A5568]">
              예: 010-1234-5678 또는 02-2668-0311
            </span>
            <input
              ref={contactRef}
              id={`${uid}-contact`}
              name="contact"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              enterKeyHint="next"
              value={contact}
              onChange={(e) => {
                const nextVal = e.target.value;
                setContact(nextVal);
                clearOrRevalidateOnChange('contact', {
                  ...currentValues,
                  contact: nextVal,
                });
              }}
              onBlur={() => handleFieldBlur('contact')}
              aria-invalid={errors.contact ? 'true' : 'false'}
              aria-describedby={
                errors.contact
                  ? `${uid}-contact-hint ${uid}-contact-error`
                  : `${uid}-contact-hint`
              }
              placeholder="010-0000-0000"
              className={`${baseInputClass} ${
                errors.contact
                  ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                  : 'border-[#CBD5E0] focus:border-[#0055CC]'
              }`}
            />
            {errors.contact && (
              <p
                id={`${uid}-contact-error`}
                role="alert"
                className="mt-1.5 text-xs font-semibold text-red-700"
              >
                {errors.contact}
              </p>
            )}
          </div>
        </div>

        {/* Email */}
        <div className="min-w-0">
          <label
            htmlFor={`${uid}-email`}
            className="block text-sm font-bold text-[#0A2540]"
          >
            이메일 <span className="text-xs font-normal text-[#4A5568]">(선택)</span>
          </label>
          <input
            ref={emailRef}
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={email}
            onChange={(e) => {
              const nextVal = e.target.value;
              setEmail(nextVal);
              clearOrRevalidateOnChange('email', {
                ...currentValues,
                email: nextVal,
              });
            }}
            onBlur={() => handleFieldBlur('email')}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            placeholder="example@company.co.kr"
            className={`${baseInputClass} ${
              errors.email
                ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                : 'border-[#CBD5E0] focus:border-[#0055CC]'
            }`}
          />
          {errors.email && (
            <p
              id={`${uid}-email-error`}
              role="alert"
              className="mt-1.5 text-xs font-semibold text-red-700"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Subject */}
        <div className="min-w-0">
          <label
            htmlFor={`${uid}-subject`}
            className="block text-sm font-bold text-[#0A2540]"
          >
            문의 제목{' '}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={subjectRef}
            id={`${uid}-subject`}
            name="subject"
            type="text"
            required
            enterKeyHint="next"
            value={subject}
            onChange={(e) => {
              const nextVal = e.target.value;
              setSubject(nextVal);
              clearOrRevalidateOnChange('subject', {
                ...currentValues,
                subject: nextVal,
              });
            }}
            onBlur={() => handleFieldBlur('subject')}
            aria-invalid={errors.subject ? 'true' : 'false'}
            aria-describedby={errors.subject ? `${uid}-subject-error` : undefined}
            placeholder="예: 오피스 빌딩 통합 시설관리 및 미화 견적 요청"
            className={`${baseInputClass} ${
              errors.subject
                ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                : 'border-[#CBD5E0] focus:border-[#0055CC]'
            }`}
          />
          {errors.subject && (
            <p
              id={`${uid}-subject-error`}
              role="alert"
              className="mt-1.5 text-xs font-semibold text-red-700"
            >
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="min-w-0">
          <label
            htmlFor={`${uid}-message`}
            className="block text-sm font-bold text-[#0A2540]"
          >
            문의 내용{' '}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <span id={`${uid}-message-hint`} className="mt-0.5 block text-xs text-[#4A5568]">
            시설 위치, 연면적, 희망 관리 분야 또는 문의 사항을 적어 주시면 더욱 정확히 안내해 드립니다.
          </span>
          <textarea
            ref={messageRef}
            id={`${uid}-message`}
            name="message"
            rows={6}
            required
            value={message}
            onChange={(e) => {
              const nextVal = e.target.value;
              setMessage(nextVal);
              clearOrRevalidateOnChange('message', {
                ...currentValues,
                message: nextVal,
              });
            }}
            onBlur={() => handleFieldBlur('message')}
            aria-invalid={errors.message ? 'true' : 'false'}
            aria-describedby={
              errors.message
                ? `${uid}-message-hint ${uid}-message-error`
                : `${uid}-message-hint`
            }
            placeholder="문의하실 내용을 상세히 적어 주세요."
            className={`mt-1.5 w-full min-w-0 rounded-xl border bg-white px-4 py-3 text-base text-[#1A202C] placeholder:text-apple-ink-muted-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] ${
              errors.message
                ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                : 'border-[#CBD5E0] focus:border-[#0055CC]'
            }`}
          />
          {errors.message && (
            <p
              id={`${uid}-message-error`}
              role="alert"
              className="mt-1.5 text-xs font-semibold text-red-700"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Privacy Consent */}
        <div
          className={`rounded-xl border p-4 text-sm ${
            errors.privacy
              ? 'border-red-400 bg-red-50/50'
              : 'border-[#E2E8F0] bg-[#F8F9FA]'
          }`}
        >
          <div className="flex items-start gap-3">
            <input
              ref={privacyRef}
              id={`${uid}-privacy`}
              name="privacy"
              type="checkbox"
              required
              checked={privacy}
              onChange={(e) => {
                const nextChecked = e.target.checked;
                setPrivacy(nextChecked);
                clearOrRevalidateOnChange('privacy', {
                  ...currentValues,
                  privacy: nextChecked,
                });
              }}
              aria-invalid={errors.privacy ? 'true' : 'false'}
              aria-describedby={errors.privacy ? `${uid}-privacy-error` : undefined}
              className="mt-2 h-5 w-5 shrink-0 cursor-pointer rounded border-[#CBD5E0] accent-[#0055CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
            />
            <label
              htmlFor={`${uid}-privacy`}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center py-1 text-xs leading-relaxed text-[#1A202C] sm:text-sm"
            >
              <span>
                개인정보 수집 및 이용에 동의합니다.{' '}
                <span className="text-[#4A5568]">
                  (수집항목: 이름/회사명, 연락처, 이메일 / 목적: 상담 접수 및 결과 회신 /
                  보유기간: 문의 처리 완료 후 관련 법령에 따라 파기)
                </span>
              </span>
            </label>
          </div>
          {errors.privacy && (
            <p
              id={`${uid}-privacy-error`}
              role="alert"
              className="mt-2 pl-8 text-xs font-semibold text-red-700"
            >
              {errors.privacy}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0055CC] px-8 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#003D99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:cursor-not-allowed disabled:opacity-55"
          >
            <Send className="h-5 w-5" aria-hidden="true" />
            <span>{submitting ? '문의 접수 중...' : '상담 문의 접수하기'}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
