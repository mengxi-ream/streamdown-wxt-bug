import StreamdownExample from "@/components/ui/streamdown-exmaple";

export default function App() {
  return (
    <div className="bg-yellow-400 z-[2147483647] text-2xl">Hello World
      {/* TODO: uncomment this to see the bug: Could not load file 'content-scripts/content.js' for content script. It isn't UTF-8 encoded. */}
      {/* <StreamdownExample /> */}
    </div>);
}