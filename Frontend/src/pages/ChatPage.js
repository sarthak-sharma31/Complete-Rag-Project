import { useOutletContext } from "react-router-dom";
import React, { useState } from 'react'
import ChatMessages from '../components/ChatMessages';

export default function ChatPage() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [documentUploaded, setDocumentUploaded] = useState(false); // Set to false
    const [docData, setDocData] = useState(null);

    const { messages } = useOutletContext();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setSelectedFile(file);
    };

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!selectedFile) {
            alert("Please select a file first");
            return;
        }

        const formData = new FormData();
        formData.append("file", selectedFile);

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const res = await fetch("http://127.0.0.1:5000/documents/upload", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const data = await res.json();
            
            if (!res.ok) {
                throw new Error(data.error || "Upload failed");
            }
            setDocData(data);
            setDocumentUploaded(true);
            setSelectedFile(null);
        } catch (err) {
            console.error(err);
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleMessage = async (e) => {
        e.preventDefault();
    }
    return (
        <>
            {documentUploaded ? <ChatMessages data={docData}/>
                :
                <>
                    <h1>Can I help you with anything?</h1>

                    <div className="upload-container">
                        <form className="file-upload-form" onSubmit={handleUpload}>
                            <label htmlFor="file" className="file-upload-label">
                                <div className="file-upload-design">
                                    <svg viewBox="0 0 640 512" height="1em">
                                        <path
                                            d="M144 480C64.5 480 0 415.5 0 336c0-62.8 40.2-116.2 96.2-135.9c-.1-2.7-.2-5.4-.2-8.1c0-88.4 71.6-160 160-160c59.3 0 111 32.2 138.7 80.2C409.9 102 428.3 96 448 96c53 0 96 43 96 96c0 12.2-2.3 23.8-6.4 34.6C596 238.4 640 290.1 640 352c0 70.7-57.3 128-128 128H144zm79-217c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l39-39V392c0 13.3 10.7 24 24 24s24-10.7 24-24V257.9l39 39c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-80-80c-9.4-9.4-24.6-9.4-33.9 0l-80 80z"
                                        ></path>
                                    </svg>
                                    <p>Drag and Drop</p>
                                    <p>or</p>
                                    <span className="browse-button">{loading ? "Uploading..." : "Browse file"}</span>
                                </div>
                                <input id="file" type="file" accept=".pdf,.txt" onChange={handleFileChange} disabled={loading} />
                            </label>
                            {selectedFile && (
                                <>
                                    <p style={{ marginTop: "10px" }}>
                                        Selected: {selectedFile.name}
                                    </p>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="uploadBtn"
                                    >
                                        Upload
                                    </button>
                                </>
                            )}
                        </form>
                    </div>
                </>
            }

            {messages?.map((msg, index) => (
                <div
                    key={index}
                    className={msg.sender === "user" ? "user-msg msg" : "bot-msg msg"}
                >
                    {msg.text}
                </div>
            ))}
        </>
    );
}
