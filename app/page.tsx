

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
       
        <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <h1 className="max-w-x text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            모든 가치의 전도가 필요하다.
          </h1>
          <p className="max-w-x text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            영상은 준비되었으나, 자막은 없고
          </p>
          <p className="max-w-x text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            시간은 흐르지만 타이핑은 느리고
          </p>
          <p className="max-w-x text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            데드라인이 다가오지만 손가락은 지쳐갑니다.
          </p>
          <p className="max-w-x text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {" "}
            <a
              href="/editor"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              에디터
            </a>{""}
            에서 자동 자막 생성 해보세요. 손가락이 편안합니다.{" "}

          </p>
        </div>

 
      </main>
    </div>
  );
}
