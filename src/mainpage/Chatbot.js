import {useEffect} from "react";

const Chatbot = () => {
    useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1";
    script.async = true;
    document.body.appendChild(script);

    const dfMessenger = document.createElement("df-messenger");
    dfMessenger.setAttribute("intent", "WELCOME");
    dfMessenger.setAttribute("chat-title", "Testing");
    dfMessenger.setAttribute("agent-id", "48dfee61-7f3d-4c3e-a818-4fc9bc0ab977");
    dfMessenger.setAttribute("language-code", "en");

    document.body.appendChild(dfMessenger);

    // Optional: Clean up on unmount
    return () => {
      document.body.removeChild(dfMessenger);
      document.body.removeChild(script);
    };
  }, []);

  return null; // this component doesn't render visible JSX
};

export default Chatbot;
