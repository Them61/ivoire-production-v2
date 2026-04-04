import { useEffect } from 'react';

declare global {
  interface Window {
    iFrameResize: any;
  }
}

interface TixtreeWidgetProps {
  type?: 'event' | 'events' | 'gift-cards';
  id?: string;
  showHeader?: boolean;
}

export default function TixtreeWidget({ 
  type = 'events', 
  id = 'ivoireproduction',
  showHeader = true
}: TixtreeWidgetProps) {
  useEffect(() => {
    const wrapper = document.getElementById("tixtree-wrapper");
    if (!wrapper) return;

    // Clear wrapper to avoid duplicates on re-render
    wrapper.innerHTML = '';

    const script = document.createElement("script");
    script.id = "tixtree-script";
    script.src = "https://www.tixtree.com/widgets/tixtree.js";
    script.setAttribute("data-type", type);
    script.setAttribute("data-id", id);
    script.setAttribute("data-header", showHeader ? "show" : "hide");
    script.setAttribute("data-style", "rounded");
    script.setAttribute("data-theme", "dark");
    
    wrapper.appendChild(script);

    // Custom loader logic provided by user
    const loadWidget = () => {
      let pageUrl = "https://www.tixtree.com";
      const dataId = script.getAttribute("data-id");
      const dataType = script.getAttribute("data-type");
      const dataStyle = script.getAttribute("data-style") || "rounded";
      const dataHeader = script.getAttribute("data-header") || "show";
      const dataTheme = script.getAttribute("data-theme") || "dark";

      if (dataId) {
        switch (dataType) {
          case "event":
            pageUrl += "/e/" + dataId;
            break;
          case "events":
            pageUrl += "/o/" + dataId;
            break;
          case "gift-cards":
            pageUrl += "/o/" + dataId + "/gift-cards";
            break;
          default:
            return;
        }
        pageUrl += "/widget?cb=" + Date.now() + "&style=" + dataStyle + "&header=" + dataHeader + "&theme=" + dataTheme + "&color=000000&footer=hide";
      }

      const iframeResizerScript = document.createElement("script");
      iframeResizerScript.src = "https://www.tixtree.com/widgets/resizer.js";
      iframeResizerScript.onload = function () {
        const iframe = document.createElement("iframe");
        iframe.id = "tixtree-widget";
        iframe.src = pageUrl;
        iframe.style.width = "100%";
        iframe.style.border = "none";
        iframe.style.transition = "height 0.2s";
        iframe.style.borderRadius = (dataStyle === "sharp" ? "0px" : "24px");
        iframe.setAttribute("allow", "payment");

        wrapper.appendChild(iframe);

        if (window.iFrameResize) {
          window.iFrameResize(
            {
              heightCalculationMethod: "taggedElement",
              checkOrigin: false,
              log: false,
            },
            iframe
          );
        }
      };

      document.head.appendChild(iframeResizerScript);
    };

    // The tixtree.js script might do its own thing, but the user provided a custom function.
    // We'll run the custom function logic.
    loadWidget();

    return () => {
      // Cleanup if necessary
      const resizerScript = document.querySelector('script[src="https://www.tixtree.com/widgets/resizer.js"]');
      if (resizerScript) resizerScript.remove();
    };
  }, [type, id, showHeader]);

  return (
    <div id="tixtree-wrapper" className="min-h-[400px] w-full">
      {/* Widget will be injected here */}
    </div>
  );
}
