export const dynamic = 'force-dynamic';
export const runtime = 'edge';
// This page demonstrates ISR with 60-second revalidation
export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  // Simulate fetching data (we'll replace this with WordPress API later)
  const currentTime = new Date().toISOString();
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          Next.js 15 + ISR + Cloudflare 🚀
        </h1>
        <p className="text-xl mb-2">
          This page regenerates every 60 seconds
        </p>
        <p className="text-sm text-gray-600">
          Generated at: {currentTime}
        </p>        
      </div>
    </main>
  );
}