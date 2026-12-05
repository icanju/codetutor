# 코드온 | 코드 작성 및 AI 튜터 활용 시스템

## 로컬 실행

Node.js 20 이상에서 `npm start`를 실행하면 3000번 포트에서 앱이 열립니다. Gemini와 Supabase의 비밀 키는 `.env`에서 읽으며 GitHub 업로드 대상에서 제외되어 있습니다.

## Ollama 로컬 버전

Node.js 20 이상과 Gemma 4를 지원하는 Ollama가 필요합니다. Ollama의 클라우드 기능을 비활성화한 상태에서 Ollama를 실행하고 로컬 모델을 내려받습니다. [Ollama FAQ](https://docs.ollama.com/faq#how-do-i-disable-ollama%27s-cloud-features)

```powershell
ollama pull gemma4:e2b
```

프로젝트의 `.env`에 아래 값과 기존 Supabase 설정을 넣고 `npm start`를 실행합니다.

```dotenv
AI_PROVIDER=ollama
OLLAMA_MODEL=gemma4:e2b
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
```

기본 접속 주소는 `http://127.0.0.1:3000`입니다. Ollama는 같은 컴퓨터의 `127.0.0.1:11434`에서 실행합니다. 학생용 교내 배포는 운영 호스트의 HTTPS 프록시와 접근 제어를 구성한 후 해당 프록시에서 앱에 연결합니다. 이 구성의 AI 추론은 로컬에서 실행하며 로그인, 수업, 튜터 기록은 Supabase를 사용합니다.

## Vercel 배포

GitHub 저장소를 Vercel 프로젝트로 가져온 뒤 환경변수에 `AI_PROVIDER=gemini`, `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`를 등록합니다. Gemini 모델 선택에는 기존 `GEMINI_MODEL`, `GEMINI_FALLBACK_MODELS` 설정을 사용할 수 있습니다. 배포 후 `/api/health`의 `aiProvider`, `aiConfigured`, `databaseReady`를 확인하고 학생 계정으로 3단계 힌트를 테스트합니다.

## Render 배포

1. 작업 화면 위쪽의 GitHub 버튼으로 프로젝트를 본인 저장소에 연결합니다. `.env`는 저장소에 올리지 않습니다.
2. Render에서 `New` → `Blueprint`를 선택하고 연결한 저장소를 가져옵니다. 저장소의 `render.yaml` 설정을 사용합니다.
3. Render Blueprint에서 Gemini와 Supabase 환경변수를 비밀 값으로 등록한 뒤 배포합니다.
4. `/api/health`에서 `aiConfigured`, `supabaseConfigured`가 `true`인지 확인합니다.

Render 무료 서비스는 사용이 없으면 잠들 수 있어 다시 접속할 때 시작 지연이 생길 수 있습니다. AI 무료 사용량과 모델 사용 가능 여부는 Google AI Studio의 정책을 따릅니다.

Supabase 스키마와 샘플은 `supabase/schema.sql`, `supabase/seed.sql`에 있습니다. Table Editor 사용법은 `SUPABASE_SETUP.md`, 교사용 AI 점검표는 `TEACHER_GUIDE.md`를 확인하세요. Supabase에서 스키마와 교사 계정을 설정한 뒤 실제 로그인·학생 계정·튜터 기록을 사용할 수 있습니다.

학생은 자유 코드 튜터를 기본으로 사용하고, 필요할 때만 문제 풀이 모드로 전환합니다. 교사용 오류 확인 파일은 `teacher-tests/`에 있습니다. 이 파일은 AI 커리큘럼에 포함되지 않습니다.

Judge0는 아직 연결하지 않았습니다. 이 동안 브라우저 Python 실행과 AI 튜터는 쓸 수 있지만 비공개 테스트케이스 채점은 비활성화됩니다.

노트북 기반 튜터 문맥은 `curriculum.md`에 요약되어 있으며, Colab 사용자 메타데이터와 실행 출력은 포함하지 않습니다.
