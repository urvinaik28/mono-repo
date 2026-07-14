import { Button, Card } from "@myapp/ui";
import { config } from "@myapp/config";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">{config.appName}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Welcome">
            <p className="text-gray-600 mb-4">This is your full-stack monorepo starter.</p>
            <Button>Get Started</Button>
          </Card>
          <Card title="API Connected">
            <p className="text-gray-600 mb-4">Backend running at {config.apiUrl}</p>
            <Button variant="secondary">View Docs</Button>
          </Card>
        </div>
      </div>
    </main>
  );
}
