import { Outlet } from "react-router-dom";
import { useState } from "react";
import ChatInput from "./ChatInput";
import Sidebar from "./Sidebar";

import '../css/main-content.css';
import AllDocuments from "../pages/AllDocuments";

export default function MainContent() {

    const [collapsed, setCollapsed] = useState(false);
    const [messages, setMessages] = useState([]);

    return (
        <>
            <Sidebar collapsed={collapsed} toggle={() => setCollapsed(!collapsed)} />
            <div className="main">
                <main className="content">

                    <div className="chat-here">
                            <Outlet context={{ messages }} />
                    </div>

                    <div className="input-contaier">
                        <ChatInput setMessages={setMessages} />
                    </div>
                </main>
            </div>
        </>

    );
}
