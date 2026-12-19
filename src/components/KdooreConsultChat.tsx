'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowDownRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  MessageSquareText,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import type {
  ConsultCitation,
  ConsultHistoryItem,
  SuggestedInquiry,
} from '@/lib/kdoore-knowledge';

export interface KdooreConsultChatProps {
  onHandoffToInquiry: (suggested: SuggestedInquiry) => void;
}

interface ChatTurn {
  id: string;
  question: string;
  mode: 'grounded' | 'withheld';
  answer: string;
  citations: ConsultCitation[];
  suggestedInquiry: SuggestedInquiry;
}

const MAX_QUESTION_LENGTH = 1000;

const QUICK_PROMPTS: readonly string[] = [
  '건물종합관리(FM) 견적 절차는?',
  '사회적기업 우선구매 및 ESG 혜택이 궁금해요',
  '경비·미화·방역·저수조 통합 관리 가능한가요?',
  '두레몰 공공기관 우선구매 납품 문의',
  '오시는 길과 대표 연락처를 알려주세요',
];

const GUIDE_STEPS = [
  {
    step: '1',
    title: '궁금한 관리 분야 선택/질문',
    desc: '추천 질문 클릭 또는 직접 입력',
  },
  {
    step: '2',
    title: '근거 기반 즉시 안내 확인',
    desc: '사업분야 · 정부지원 · 절차 확인',
  },
  {
    step: '3',
    title: '아래 상담 폼으로 원클릭 접수',
    desc: '문의 내용 자동 채움 및 전송',
  },
] as const;

function isSafeInternalHref(href: string): boolean {
  return typeof href === 'string' && href.startsWith('/') && !href.startsWith('//');
}

function getModeBadge(mode: ChatTurn['mode']): {
  label: string;
  className: string;
} {
  if (mode === 'withheld') {
    return {
      label: '상담 연결 안내',
      className: 'border-amber-200 bg-amber-50 text-amber-900',
    };
  }
  return {
    label: '공개 안내 근거',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  };
}

export default function KdooreConsultChat({
  onHandoffToInquiry,
}: KdooreConsultChatProps) {
  const uid = useId();
  const headingId = `${uid}-chat-heading`;
  const textareaId = `${uid}-question`;
  const counterId = `${uid}-counter`;
  const errorId = `${uid}-error`;

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [question, setQuestion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [fieldInvalid, setFieldInvalid] = useState(false);

  useEffect(() => {
    if (turns.length > 0) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      threadEndRef.current?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  }, [turns.length]);

  const submitQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      setFieldInvalid(true);
      setChatError('질문 내용을 입력해 주세요.');
      inputRef.current?.focus();
      return;
    }

    if (trimmed.length > MAX_QUESTION_LENGTH) {
      setFieldInvalid(true);
      setChatError('질문은 1,000자 이내로 입력해 주세요.');
      inputRef.current?.focus();
      return;
    }

    setFieldInvalid(false);
    setChatError(null);
    setSubmitting(true);

    const history: ConsultHistoryItem[] = turns.flatMap((turn) => [
      { role: 'user' as const, text: turn.question },
      { role: 'assistant' as const, text: turn.answer },
    ]);

    try {
      const res = await fetch('/api/consult-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, history }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        setChatError(
          typeof data?.message === 'string' && data.message
            ? data.message
            : '답변 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
        );
        return;
      }

      const newTurn: ChatTurn = {
        id: `${Date.now()}-${turns.length + 1}`,
        question: trimmed,
        mode: data.mode === 'withheld' ? 'withheld' : 'grounded',
        answer: typeof data.answer === 'string' ? data.answer : '',
        citations: Array.isArray(data.citations) ? data.citations : [],
        suggestedInquiry: data.suggestedInquiry ?? {
          category: '기타 문의',
          subject: '케이두레 맞춤 상담 문의',
          message: trimmed,
        },
      };

      setTurns((prev) => [...prev, newTurn]);
      setQuestion('');
    } catch {
      setChatError(
        '네트워크 연결을 확인하지 못했습니다. 잠시 후 다시 시도하거나 아래 상담 접수 폼을 이용해 주세요.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    await submitQuestion(question);
  };

  const handleQuickPromptClick = async (prompt: string) => {
    if (submitting) return;
    setQuestion(prompt);
    await submitQuestion(prompt);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (!submitting) {
        void submitQuestion(question);
      }
    }
  };

  const handleResetChat = () => {
    setTurns([]);
    setQuestion('');
    setChatError(null);
    setFieldInvalid(false);
    inputRef.current?.focus();
  };

  const trimmedLength = question.trim().length;
  const isOverLimit = trimmedLength > MAX_QUESTION_LENGTH;

  return (
    <section
      aria-labelledby={headingId}
      data-testid="kdoore-consult-chat"
      className="rounded-2xl border border-[#d0dae8] bg-white p-5 shadow-[0_8px_30px_rgba(10,37,64,0.06)] sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0055CC]">
            K-DOORE CONSULT ASSISTANT
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <h2
              id={headingId}
              className="text-xl font-bold tracking-tight text-[#0A2540] sm:text-2xl"
            >
              케이두레 AI·전문상담 안내 채팅방
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#0055CC]/20 bg-[#0055CC]/10 px-3 py-1 text-xs font-semibold text-[#0055CC]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              즉시 안내 · 무료 상담
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#4A5568]">
            건물종합관리 · 견적 · 정부지원 즉시 안내 — 별도 로그인 없이 바로 질문하실 수 있습니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#CBD5E0] bg-[#F8F9FA] px-3 py-1 text-xs font-semibold text-[#1A365D]">
            공개 사업자료 기반
          </span>
          {turns.length > 0 && (
            <button
              type="button"
              onClick={handleResetChat}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E0] bg-white px-3.5 py-2 text-xs font-semibold text-[#4A5568] transition-colors hover:border-[#0055CC] hover:text-[#0055CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              대화 초기화
            </button>
          )}
        </div>
      </div>

      {/* 3-step quick guide banner */}
      <ol
        aria-label="상담 안내 채팅방 이용 절차"
        className="mt-5 grid gap-2.5 sm:grid-cols-3"
      >
        {GUIDE_STEPS.map((item) => (
          <li
            key={item.step}
            className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] px-3.5 py-3"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0A2540] text-xs font-bold text-white">
              {item.step}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#0A2540] sm:text-sm">
                {item.title}
              </p>
              <p className="mt-0.5 text-[11px] text-[#4A5568]">{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* Quick prompt chips */}
      <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F0F4F8]/70 px-4 py-3.5">
        <p className="mb-2.5 text-xs font-semibold text-[#1A365D]">
          자주 묻는 추천 질문 (클릭하면 즉시 안내를 확인합니다)
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={submitting}
              onClick={() => void handleQuickPromptClick(prompt)}
              className="min-h-[44px] cursor-pointer rounded-full border border-[#CBD5E0] bg-white px-4 py-2 text-left text-xs font-medium text-[#0A2540] transition-colors hover:border-[#0055CC] hover:bg-[#0055CC] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:cursor-not-allowed disabled:opacity-50 sm:text-[13px]"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Q&A Thread */}
      <div
        aria-live="polite"
        aria-relevant="additions"
        className="mt-5 max-h-[460px] space-y-4 overflow-y-auto rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] p-4 sm:p-5"
      >
        {turns.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0055CC]/10 text-[#0055CC]">
              <MessageSquareText className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm font-semibold text-[#0A2540]">
              케이두레 건물종합관리 · 정부지원 안내 채팅방입니다
            </p>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#4A5568] sm:text-sm">
              위 추천 질문을 선택하시거나 아래 입력창에 궁금한 분야(시설유지관리 FM, 경비·보안,
              환경미화·소독방역, 저수조 청소, 근로자파견, 사회적기업 우선구매, 두레몰)를
              입력해 보세요.
            </p>
          </div>
        ) : (
          turns.map((turn, idx) => {
            const badge = getModeBadge(turn.mode);
            return (
              <div
                key={turn.id}
                data-testid={`chat-turn-${idx + 1}`}
                className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A2540]">
                    <User className="h-3.5 w-3.5 text-[#0055CC]" aria-hidden="true" />
                    상담 질문 #{idx + 1}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                </div>

                {/* User Bubble */}
                <div className="rounded-xl border border-[#0055CC]/15 bg-[#F0F4F8] px-4 py-3 text-sm font-medium text-[#0A2540]">
                  <span className="mr-1.5 font-bold text-[#0055CC]">Q.</span>
                  <span className="break-words whitespace-pre-wrap">{turn.question}</span>
                </div>

                {/* Assistant Bubble */}
                <div className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm leading-relaxed text-[#1A202C]">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#0A2540]">
                    <Bot className="h-4 w-4 text-[#0055CC]" aria-hidden="true" />
                    <span>케이두레 안내 답변</span>
                  </div>
                  <div className="break-words whitespace-pre-wrap text-[14px] leading-relaxed text-[#2D3748]">
                    {turn.answer}
                  </div>

                  {/* Citations + Handoff Footer */}
                  <div className="mt-4 flex flex-col gap-3 border-t border-[#E2E8F0] pt-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      {turn.citations.length > 0 && (
                        <>
                          <span className="text-[11px] font-semibold text-[#4A5568]">
                            관련 안내:
                          </span>
                          {turn.citations.map((c) =>
                            isSafeInternalHref(c.href) ? (
                              <Link
                                key={`${turn.id}-${c.id}`}
                                href={c.href}
                                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#0055CC]/20 bg-[#F8F9FA] px-3 py-2 text-xs font-medium text-[#0055CC] transition-colors hover:border-[#0055CC] hover:bg-[#0055CC] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                              >
                                <span>{c.title}</span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </Link>
                            ) : null
                          )}
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onHandoffToInquiry(turn.suggestedInquiry)}
                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0055CC] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#003D99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>이 내용으로 상담 접수 이어가기</span>
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={threadEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleFormSubmit}
        aria-labelledby={headingId}
        noValidate
        className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={textareaId}
            className="text-sm font-bold text-[#0A2540]"
          >
            상담 안내 질문 입력
          </label>
          <span
            id={counterId}
            className={`text-xs font-medium ${
              isOverLimit ? 'font-bold text-red-700' : 'text-[#4A5568]'
            }`}
          >
            {question.length} / 1,000자
          </span>
        </div>

        <textarea
          ref={inputRef}
          id={textareaId}
          name="question"
          rows={3}
          value={question}
          onChange={(e) => {
            setQuestion(e.target.value);
            if (chatError && e.target.value.trim().length > 0 && e.target.value.trim().length <= MAX_QUESTION_LENGTH) {
              setChatError(null);
              setFieldInvalid(false);
            }
          }}
          onKeyDown={handleKeyDown}
          enterKeyHint="send"
          aria-invalid={fieldInvalid || isOverLimit ? 'true' : 'false'}
          aria-describedby={chatError ? `${counterId} ${errorId}` : counterId}
          placeholder="예: 건물종합관리(FM) 견적은 어떻게 진행되나요? / 사회적기업 우선구매 증빙 절차가 궁금합니다."
          className={`mt-2 w-full min-w-0 rounded-xl border bg-white px-4 py-3 text-base text-[#1A202C] placeholder:text-apple-ink-muted-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] ${
            fieldInvalid || isOverLimit
              ? 'border-red-500 focus:border-red-600'
              : 'border-[#CBD5E0] focus:border-[#0055CC]'
          }`}
        />

        {submitting && (
          <div
            role="status"
            aria-live="polite"
            className="mt-3 flex items-center gap-2 rounded-lg border border-[#0055CC]/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0055CC]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 animate-pulse rounded-full bg-[#0055CC]"
            />
            <span>케이두레 공개 사업자료를 바탕으로 안내 답변을 준비하고 있습니다...</span>
          </div>
        )}

        {chatError && (
          <div
            id={errorId}
            role="alert"
            className="mt-3 rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-red-900 sm:text-sm"
          >
            {chatError}
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#4A5568]">
            Enter 키로 전송 · Shift+Enter 줄바꿈
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0A2540] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1A365D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055CC] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{submitting ? '안내 확인 중...' : '안내 받기'}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
