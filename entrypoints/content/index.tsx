import ReactDOM from "react-dom/client";
import App from "./App";
import "@/assets/tailwind.css";

export default defineContentScript({
  matches: ['*://*/*'],
  cssInjectionMode: 'ui',
  async main(ctx) {
    const ui = await createShadowRootUi(ctx, {
      name: 'content-script',
      position: "modal",
      onMount: (container, shadow, shadowHost) => {
        const wrapper = document.createElement('div')
        wrapper.className = 'text-base antialiased font-sans z-[2147483647]'
        container.append(wrapper)

        const root = ReactDOM.createRoot(wrapper)
        root.render(<App />)
      },
      onRemove: () => {
      },
    })

    ui.mount();
  },
});