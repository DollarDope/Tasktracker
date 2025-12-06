import TaskTracker from "./components/TaskTracker";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-10 font-sans dark:bg-black">
      <main className="mx-auto w-full max-w-3xl">
        <TaskTracker />
      </main>
    </div>
  );
}


