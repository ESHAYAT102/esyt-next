import { HomeLayout } from "fumadocs-ui/layouts/home";
import Link from "next/link";
import { Metadata } from "next";
import { baseOptions } from "@/lib/layout.shared";

export const metadata: Metadata = {
  title: "ESYT - The Best Way To Start A React Project",
  description:
    "A modern CLI tool to quickly scaffold Vite or Next.js projects with your preferred tech stack.",
};

export default function Home() {
  return (
    <HomeLayout {...baseOptions()} nav={{ title: "ESYT" }}>
      <div className="flex flex-col min-h-screen">
        <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 md:py-24 text-center">
          <div className="max-w-4xl mx-auto">
            <img
              className="w-[90vw] max-w-xl mx-auto mb-10"
              src="logo.png"
              alt="ESYT Logo"
            />
            <p className="text-xl md:text-2xl text-fd-muted-foreground mb-8 max-w-2xl mx-auto">
              The Best Way To Start A React Project
            </p>

            <div className="bg-[#101418] border border-fd-border rounded-lg p-4 mb-8 font-mono text-left overflow-x-auto">
              <div className="flex items-center gap-2">
                <span className="text-[#9ccbfb]">$</span>
                <code className="text-fd-foreground">
                  bun create esyt@latest
                </code>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link
                href="/docs"
                className="px-6 py-3 bg-[#9ccbfb] text-[#101418] rounded-full font-medium hover:bg-[#7bb8ea] transition-colors"
              >
                Get Started
              </Link>
              <a
                href="https://github.com/ESHAYAT102/esyt"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-fd-border rounded-full font-medium hover:bg-fd-accent transition-colors"
              >
                View on GitHub
              </a>
            </div>

            <div className="mb-16 rounded-lg overflow-hidden border border-fd-border shadow-lg">
              <img
                src="esyt.gif"
                alt="ESYT demo"
                className="w-full max-w-3xl mx-auto"
              />
            </div>
          </div>
        </section>

        <section className="bg-fd-accent/30 py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why ESYT?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-fd-background border border-fd-border rounded-lg p-6">
                <div className="text-3xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
                <p className="text-fd-muted-foreground">
                  Get your project up and running in seconds. No more manual
                  setup or configuration.
                </p>
              </div>
              <div className="bg-fd-background border border-fd-border rounded-lg p-6">
                <div className="text-3xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold mb-2">Flexible</h3>
                <p className="text-fd-muted-foreground">
                  Choose from Vite or Next.js, JavaScript or TypeScript, and any
                  package you need.
                </p>
              </div>
              <div className="bg-fd-background border border-fd-border rounded-lg p-6">
                <div className="text-3xl mb-4">🔧</div>
                <h3 className="text-xl font-semibold mb-2">Smart Automation</h3>
                <p className="text-fd-muted-foreground">
                  Automatically installs dependencies, opens your editor, and
                  starts the dev server.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Quick Example
            </h2>
            <p className="text-fd-muted-foreground mb-8">
              Run non-interactively with Tailwind and dotenv, install deps, open
              VSCode, run dev:
            </p>
            <div className="bg-[#101418] border border-fd-border rounded-lg p-4 mb-8 font-mono text-left overflow-x-auto">
              <code className="text-fd-foreground text-sm md:text-base">
                bun create esyt -- -vite -ts test-app --tailwindcss
                --react-router --dotenv --axios -i -code -no-git -dev
              </code>
            </div>
            <Link
              href="/docs"
              className="inline-block px-6 py-3 bg-[#9ccbfb] text-[#101418] rounded-full font-medium hover:bg-[#7bb8ea] transition-colors"
            >
              Read the Docs
            </Link>
          </div>
        </section>
      </div>
    </HomeLayout>
  );
}
