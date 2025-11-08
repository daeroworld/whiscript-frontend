// app/about/page.tsx

export default function AboutPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
        {/* Hero Section */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left mb-16">
          <h1 className="max-w-x text-4xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50">
            "손가락의 건강과 시간을 보호하는 가치를 추구합니다."
          </h1>
          
          <p className="max-w-x text-xl leading-8 text-zinc-600 dark:text-zinc-400">
            — 현실주의자
          </p>
        </div>

        {/* Origin Story */}
        <section className="mb-16 w-full">
          <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
            🎬 탄생 배경: 허무와 타이핑 사이
          </h2>
          <div className="space-y-4 text-zinc-600 dark:text-zinc-400">
            <p className="text-lg leading-8">
              어느 날, 대로는 자막 편집하다가 회의감을 느꼈습니다.
            </p>
            <p className="text-lg leading-8">
              <span className="italic">"지금 내가 들이고 있는 노력은 정말 창작의 본질일까?"</span>
            </p>
            <p className="text-lg leading-8">
              그리고 깨달았습니다. 
            </p>
             <strong>AI는 모든 것을 해결해주는 만능 기술이 아니라,</strong>
  <br />
  <strong>단순 반복 작업에서 우리를 해방시키는 도구라는 것을.</strong>
          </div>
        </section>

        {/* Features as Monty Python Sketch */}
        <section className="mb-16 w-full">
          <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
            ✨ 무엇을 할 수 있나요?
          </h2>
          
          <div className="space-y-6">
            {/* Feature 1 */}
            <div className="border-l-4 border-blue-500 pl-4 py-2">
              <h3 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
                1. 업로드의 마법
              </h3>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-2">
                "비디오를 주세요. 오디오도 됩니다. 심지어 MP3도!"
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500 italic">
                * 앵무새는 지원하지 않습니다. 죽었든 살았든.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="border-l-4 border-green-500 pl-4 py-2">
              <h3 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
                2. 편집의 예술
              </h3>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-2">
                "완벽한 자막은 없습니다. 하지만 편집 가능한 자막은 있습니다!"
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500 italic">
                * 클릭 한 번으로 수정. 만능 편집 노예는 별도 판매.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="border-l-4 border-purple-500 pl-4 py-2">
              <h3 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
                3. 내보내기의 자유
              </h3>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-2">
                ".srt? .vtt? .ass? .xml? 전부 됩니다. 우리는 차별하지 않습니다."
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500 italic">
                * 포맷 전쟁은 끝났습니다.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="mb-16 w-full bg-zinc-100 dark:bg-zinc-900 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
            📜 별의별 기획의 철학 (대충 그런 것)
          </h2>
          <div className="space-y-3">
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              <strong>"시간은 돈이다"</strong> — 벤자민 프랭클린
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              <strong>"시간은 돈이다. 유일한 차이점은 내가 그것을 소유한다는 것이다."</strong> — 핏불
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              <strong>"하지만 AI로 시간을 절약할 수는 있다"</strong> — 대로
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mt-4">
              결론: <span className="font-semibold">자막은 AI에게 맡기고 할거 하세요.</span>
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16 w-full">
          <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
            ❓ 자주 묻는 질문들
          </h2>
          <div className="space-y-6">
            <div>
              <p className="text-lg font-semibold text-black dark:text-zinc-50 mb-2">
                Q: 정말 무료인가요?
              </p>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">
                A: "무료란 무엇인가?" — 철학적 질문입니다. 일단 사용해보세요.
              </p>
            </div>
            
            <div>
              <p className="text-lg font-semibold text-black dark:text-zinc-50 mb-2">
                Q: 정확도는 어느 정도인가요?
              </p>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">
                A: 완벽함이란 환상이예요. 하지만 95%는 됩니다.
              </p>
            </div>
            
            <div>
              <p className="text-lg font-semibold text-black dark:text-zinc-50 mb-2">
                Q: 버그가 있으면 어떡하죠?
              </p>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">
                A: 그것은 버그가 아니라 기능입니다.
              </p>
            </div>

          </div>
        </section>

        {/* Call to Action */}
        <section className="w-full text-center border-t border-zinc-300 dark:border-zinc-700 pt-8">
          <h2 className="text-2xl font-semibold mb-4 text-black dark:text-zinc-50">
            이제 시작할 시간입니다
          </h2>

          
          <a  href="/editor"
            className="inline-block bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            에디터로 이동 →
          </a>
          <p className="text-sm text-zinc-500 dark:text-zinc-500 italic mt-4">
            * 박수는 손가락이 회복된 뒤에 쳐주세요.
          </p>
        </section>

        {/* Footer Quote */}
        <div className="w-full text-center mt-16 pt-8 border-t border-zinc-300 dark:border-zinc-700">
          <p className="text-sm text-zinc-500 dark:text-zinc-500 italic">
            "자막을 오래 응시하면, 자막도 당신을 응시한다."
          </p>
          <p className="text-sm text-zinc-400 dark:text-zinc-600 mt-2">
            "- 니체"
          </p>
        </div>

      </main>
    </div>
  )
}