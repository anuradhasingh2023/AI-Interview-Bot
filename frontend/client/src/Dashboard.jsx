import { useState } from "react";
import axios from "axios";
import "./App.css";

function Dashboard() {

  const [company, setCompany] = useState("");
  const [data, setData] = useState(null);

  const [userQuestion, setUserQuestion] = useState("");
  const [chatResponse, setChatResponse] = useState("");

  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  // COMPANY SEARCH

  const getQuestions = async () => {

    if (company === "") {

      alert("Please enter company name");

      return;

    }

    try {

      setLoading(true);

      const response = await axios.get(
        `http://127.0.0.1:5000/company/${company}`
      );

      console.log(response.data);

      setData(response.data);

      setLoading(false);

    }

    catch (error) {

      console.log(error);

      setLoading(false);

      alert("Failed to fetch questions");

    }

  };

  // AI ASSISTANT

  const askAI = async () => {

    if (userQuestion === "") {
      return;
    }

    try {

      setAiLoading(true);

      const response = await axios.get(
        `http://127.0.0.1:5000/askai/${userQuestion}`
      );

      setChatResponse(response.data.answer);

      setAiLoading(false);

    }

    catch (error) {

      console.log(error);

      setAiLoading(false);

      setChatResponse("AI response failed.");

    }

  };

  return (

    <div className="dashboard-page">

      {/* NAVBAR */}

      <div className="dashboard-navbar">

        <div className="dashboard-logo">

          <div className="dashboard-logo-circle">
            PG
          </div>

          <div>

            <h1>PrepGenius AI</h1>

            <p className="dashboard-tagline">
              AI Powered Interview Prep
            </p>

          </div>

        </div>

        <div className="dashboard-user">

          Welcome Anuradha

        </div>

      </div>

      {/* HERO */}

      <div className="dashboard-hero">

        <h1>Crack Your Dream Company</h1>

        <p>
          Get company specific DSA, HR and technical
          interview preparation instantly
        </p>

        <div className="dashboard-search">

          <input
            type="text"
            placeholder="Enter Company Name..."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <button onClick={getQuestions}>

            {loading ? "Searching..." : "Search"}

          </button>

        </div>

      </div>

      {/* RESULTS */}

      {data && (

        <div className="dashboard-results">

          {/* TOPICS */}

          <div className="dashboard-card">

            <h2>Important Topics</h2>

            <ol className="topic-list">

              {data.topics && data.topics.map((topic, index) => (

                <li
                  key={index}
                  className="topic-item"
                >

                  {topic}

                </li>

              ))}

            </ol>

          </div>

          {/* DSA */}

          <div className="dashboard-card">

            <h2>Top DSA Questions</h2>

            <ol className="topic-list">

              {data.dsa && data.dsa.map((q, index) => (

                <li
                  key={index}
                  className="topic-item"
                >

                  <span className="question-main">

                    {q.title}

                  </span>

                  <span className="difficulty-text">

                    ({q.difficulty})

                  </span>

                  <a
                    href={q.link}
                    target="_blank"
                    rel="noreferrer"
                    className="question-link"
                  >

                    Solve

                  </a>

                </li>

              ))}

            </ol>

          </div>

          {/* HR */}

          <div className="dashboard-card">

            <h2>HR Interview Questions</h2>

            <ol className="topic-list">

              {data.hr && data.hr.map((q, index) => (

                <li
                  key={index}
                  className="topic-item"
                >

                  {q}

                </li>

              ))}

            </ol>

          </div>

          {/* TECHNICAL */}

          <div className="dashboard-card">

            <h2>Technical Interview Questions</h2>

            <ol className="topic-list">

              {data.technical && data.technical.map((q, index) => (

                <li
                  key={index}
                  className="topic-item"
                >

                  {q}

                </li>

              ))}

            </ol>

          </div>

        </div>

      )}

      {/* AI ASSISTANT */}

      <div className="ai-section">

        <h2>AI Interview Assistant</h2>

        <div className="ai-box">

          <div className="ai-response">

            {aiLoading
              ? "Generating AI response..."
              : chatResponse
              ? chatResponse
              : "Ask anything about coding, interviews, DSA or HR rounds..."}

          </div>

          <div className="ai-input-area">

            <input
              type="text"
              placeholder="Ask AI something..."
              value={userQuestion}
              onChange={(e) => setUserQuestion(e.target.value)}
            />

            <button onClick={askAI}>

              {aiLoading ? "Loading..." : "Ask AI"}

            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;