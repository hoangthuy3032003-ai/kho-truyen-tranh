
import React, { useEffect, useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState("");
  const [studentName, setStudentName] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!pdfFile) {
      setPdfUrl("");
      return;
    }

    const url = URL.createObjectURL(pdfFile);
    setPdfUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [pdfFile]);

  const menuItems = [
    { id: "home", label: "Trang chủ", icon: "🏠" },
    { id: "library", label: "Kho truyện", icon: "📚" },
    { id: "upload", label: "Tải truyện lên", icon: "📤" },
    { id: "student", label: "Góc học sinh", icon: "🎒" },
    { id: "results", label: "Kết quả học tập", icon: "📊" }
  ];

  const questions = [
    {
      question: "Từ nào dưới đây đồng nghĩa với từ chăm chỉ?",
      answers: ["Lười biếng", "Siêng năng", "Chậm chạp", "Nóng nảy"],
      correct: "Siêng năng"
    }
  ];

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Vui lòng chọn tệp PDF!");
      event.target.value = "";
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      alert("Tệp PDF không được vượt quá 50 MB!");
      event.target.value = "";
      return;
    }

    setPdfFile(file);
  }

  function handleSubmit() {
    if (!studentName.trim()) {
      alert("Em hãy nhập họ và tên nhé!");
      return;
    }

    if (!selectedAnswer) {
      alert("Em hãy chọn một đáp án!");
      return;
    }

    setSubmitted(true);
  }

  function renderContent() {
    switch (activeTab) {
      case "upload":
        return (
          <section className="content-section">
            <h2>📤 Tải truyện tranh lên</h2>
            <p>
              Giáo viên có thể lựa chọn tệp PDF truyện tranh
              để đưa vào kho học liệu.
            </p>

            <label className="upload-box">
              <span className="upload-icon">📚</span>
              <h3>Chọn truyện tranh PDF</h3>
              <p>Nhấn vào đây để lựa chọn tệp từ máy tính.</p>
              <span className="primary-button">
                Chọn tệp PDF
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleFileChange}
                hidden
              />
            </label>

            {pdfFile && (
              <div className="pdf-preview">
                <h3>📄 Tệp đã chọn</h3>
                <p>{pdfFile.name}</p>
                <p>
                  Dung lượng:{" "}
                  {(pdfFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
                <iframe
                  src={pdfUrl}
                  title="Xem trước truyện PDF"
                  width="100%"
                  height="500"
                />
                <p className="notice">
                  Đây là bản xem trước tạm thời.
                  Chức năng lưu truyện lên Supabase sẽ
                  được kết nối ở bước tiếp theo.
                </p>
              </div>
            )}
          </section>
        );

      case "library":
        return (
          <section className="content-section">
            <h2>📚 Kho truyện tranh</h2>
            <p>
              Những câu chuyện học tập sẽ được lưu trữ
              và hiển thị tại đây.
            </p>
            <div className="empty-state">
              <span>📖</span>
              <h3>Chưa có truyện tranh</h3>
              <p>
                Hãy tải truyện PDF đầu tiên lên kho học liệu.
              </p>
              <button
                className="primary-button"
                onClick={() => setActiveTab("upload")}
              >
                Tải truyện ngay
              </button>
            </div>
          </section>
        );

      case "student":
        return (
          <section className="content-section">
            <h2>🎒 Góc học sinh</h2>
            <p>
              Cùng đọc truyện và tham gia thử thách
              học tập nhé!
            </p>

            <div className="quiz-card">
              <h3>🌟 Thử thách từ đồng nghĩa</h3>

              <label>Họ và tên học sinh</label>
              <input
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Nhập họ và tên..."
              />

              {questions.map((item, index) => (
                <div key={index}>
                  <h3>
                    Câu {index + 1}: {item.question}
                  </h3>

                  {item.answers.map((answer) => (
                    <label
                      className="answer-option"
                      key={answer}
                    >
                      <input
                        type="radio"
                        name="answer"
                        value={answer}
                        checked={selectedAnswer === answer}
                        onChange={(e) => {
                          setSelectedAnswer(e.target.value);
                          setSubmitted(false);
                        }}
                      />
                      {answer}
                    </label>
                  ))}
                </div>
              ))}

              <button
                className="primary-button"
                onClick={handleSubmit}
              >
                Nộp bài
              </button>

              {submitted && (
                <div className="feedback">
                  {selectedAnswer === questions[0].correct
                    ? "🎉 Chính xác! Em làm rất tốt!"
                    : "💪 Chưa chính xác. Em hãy thử lại nhé!"}
                </div>
              )}
            </div>
          </section>
        );

      case "results":
        return (
          <section className="content-section">
            <h2>📊 Kết quả học tập</h2>
            <div className="empty-state">
              <span>📈</span>
              <h3>Chưa có dữ liệu kết quả</h3>
              <p>
                Kết quả học sinh sẽ được thống kê riêng
                theo từng truyện sau khi kết nối cơ sở dữ liệu.
              </p>
            </div>
          </section>
        );

      default:
        return (
          <section className="welcome-section">
            <div className="welcome-banner">
              <span className="welcome-emoji">🌈📚</span>
              <h1>Kho truyện tranh số tương tác</h1>
              <p>
                Đọc truyện – Khám phá kiến thức –
                Thử sức với những trò chơi thú vị!
              </p>
              <button
                className="primary-button"
                onClick={() => setActiveTab("library")}
              >
                Khám phá kho truyện
              </button>
            </div>

            <h2>✨ Khám phá các chức năng</h2>

            <div className="feature-grid">
              <div className="feature-card">
                <span>📤</span>
                <h3>Tải truyện</h3>
                <p>
                  Giáo viên tải truyện tranh PDF lên hệ thống.
                </p>
                <button onClick={() => setActiveTab("upload")}>
                  Bắt đầu
                </button>
              </div>

              <div className="feature-card">
                <span>📖</span>
                <h3>Đọc truyện</h3>
                <p>
                  Học sinh khám phá những câu chuyện học tập.
                </p>
                <button onClick={() => setActiveTab("library")}>
                  Khám phá
                </button>
              </div>

              <div className="feature-card">
                <span>🎮</span>
                <h3>Luyện tập</h3>
                <p>
                  Trả lời câu hỏi và tham gia thử thách.
                </p>
                <button onClick={() => setActiveTab("student")}>
                  Học ngay
                </button>
              </div>

              <div className="feature-card">
                <span>🏆</span>
                <h3>Thống kê</h3>
                <p>
                  Theo dõi kết quả và quá trình học tập.
                </p>
                <button onClick={() => setActiveTab("results")}>
                  Xem kết quả
                </button>
              </div>
            </div>
          </section>
        );
    }
  }

  return (
    <div className="app">
      <header className="top-header">
        <div className="brand">
          <span className="brand-icon">📚</span>
          <div>
            <h2>KHO TRUYỆN TRANH SỐ</h2>
            <p>Học vui mỗi ngày</p>
          </div>
        </div>
        <span className="header-label">
          🌟 Cùng học cùng khám phá
        </span>
      </header>

      <div className="main-layout">
        <aside className="sidebar">
          <h3>MENU</h3>
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={
                activeTab === item.id ? "menu-item active" : "menu-item"
              }
              onClick={() => setActiveTab(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </aside>

        <main className="main-content">
          {renderContent()}
        </main>
      </div>

      <footer className="footer">
        © 2026 Kho Truyện Tranh Số Tương Tác
        <p>Khơi dậy niềm vui học tập cho học sinh tiểu học ❤️</p>
      </footer>
    </div>
  );
}
