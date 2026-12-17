import { NextResponse } from 'next/server';
import {
  answerKdooreConsultQuestion,
  type ConsultHistoryItem,
} from '@/lib/kdoore-knowledge';

const MAX_QUESTION_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 12;

function sanitizeHistory(raw: unknown): ConsultHistoryItem[] {
  if (!Array.isArray(raw)) return [];
  const items: ConsultHistoryItem[] = [];
  for (const entry of raw.slice(-MAX_HISTORY_ITEMS)) {
    if (!entry || typeof entry !== 'object') continue;
    const rec = entry as Record<string, unknown>;
    const role = rec.role === 'user' || rec.role === 'assistant' ? rec.role : null;
    const text = typeof rec.text === 'string' ? rec.text.trim() : '';
    if (role && text) {
      items.push({ role, text: text.slice(0, MAX_QUESTION_LENGTH) });
    }
  }
  return items;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'INVALID_JSON',
        message: '올바른 요청 형식이 아닙니다.',
      },
      { status: 400 }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'INVALID_JSON',
        message: '올바른 요청 형식이 아닙니다.',
      },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const rawQuestion = typeof record.question === 'string' ? record.question : '';
  const trimmedQuestion = rawQuestion.trim();

  if (!trimmedQuestion) {
    return NextResponse.json(
      {
        ok: false,
        error: 'QUESTION_REQUIRED',
        message: '질문 내용을 입력해 주세요.',
      },
      { status: 400 }
    );
  }

  if (trimmedQuestion.length > MAX_QUESTION_LENGTH) {
    return NextResponse.json(
      {
        ok: false,
        error: 'QUESTION_TOO_LONG',
        message: '질문은 1,000자 이내로 입력해 주세요.',
      },
      { status: 400 }
    );
  }

  const history = sanitizeHistory(record.history);
  const result = answerKdooreConsultQuestion(trimmedQuestion, history);

  return NextResponse.json(
    {
      ok: true,
      mode: result.mode,
      answer: result.answer,
      citations: result.citations,
      suggestedInquiry: result.suggestedInquiry,
    },
    { status: 200 }
  );
}
