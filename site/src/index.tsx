import './index.css';
import React from "react";
import { render } from "react-dom";
import { App } from "./App";
import { ChatbotLanding } from "./components/ChatbotLanding";

const isChatbotPage = window.location.pathname.toLowerCase().includes('chatbot');

render(isChatbotPage ? <ChatbotLanding /> : <App />, document.getElementById("root"));