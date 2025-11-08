
export default function HomeLayout(

) {
    return (
<main className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
  <section className="w-full max-w-3xl py-32 px-16 bg-white dark:bg-black">
    <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
      <h2 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
        모든 가치의 전도가 필요하다.
      </h2>

      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        영상은 준비되었으나, 자막은 없고
      </p>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        시간은 흐르지만 타이핑은 느리고
      </p>

      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        데드라인이 다가오지만 손가락은 지쳐갑니다.
      </p>

      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        <a href="/editor" className="font-medium text-zinc-950 dark:text-zinc-50">
          에디터
        </a>
        에서 자동 자막 생성 해보세요. 손가락이 편안합니다.
      </p>
    </div>
  </section>
</main>
    )
}
