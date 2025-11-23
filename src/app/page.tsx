"use client";

export default function Home() {
  return (
    <>
      <main className="mobile-root">
        {/* Entire mobile screen */}
        <div className="screen">
          {/* STATUS BAR */}
          <div className="status-bar">
            <span className="status-time">1:03</span>
            <div className="status-right">
              <span className="status-icon status-signal" />
              <span className="status-icon status-wifi" />
              <span className="status-icon status-battery" />
            </div>
          </div>

          {/* HEADER */}
          <header className="header">
            <button className="back-btn" aria-label="Back">
              ‹
            </button>
            <div className="header-text">
              <h1>Mamma Mia! - New York</h1>
              <p>Thu Nov 20 at 7:00pm · Winter Garden Theatre</p>
            </div>
          </header>

          {/* CONTENT */}
          <section className="content">
            {/* Ticket Card */}
            <article className="ticket-card">
              <div className="ticket-top">
                <div className="ticket-title">
                  <span>My Tickets</span>
                </div>
                <button className="info-btn">i</button>
              </div>

              <div className="ticket-meta">
                <div className="col">
                  <span className="meta-label">SEC</span>
                  <span className="meta-value">Orc. Right</span>
                </div>
                <div className="col">
                  <span className="meta-label">ROW</span>
                  <span className="meta-value">D</span>
                </div>
                <div className="col">
                  <span className="meta-label">SEAT</span>
                  <span className="meta-value">11-12</span>
                </div>
              </div>

              <div className="transfer-free">Transfer Free</div>

              <div className="qr-area">
                <div className="qr-inner">
                  <div className="qr-block b1" />
                  <div className="qr-block b2" />
                  <div className="qr-block b3" />
                  <div className="qr-block b4" />
                </div>
              </div>
            </article>

            {/* Form */}
            <div className="form">
              <p className="selected">2 Tickets Selected</p>

              <label className="field">
                <span className="field-label">First Name</span>
                <input className="field-input" placeholder="-" />
              </label>

              <label className="field">
                <span className="field-label">Last Name</span>
                <input className="field-input" placeholder="-" />
              </label>

              <label className="field">
                <span className="field-label">Email or Mobile Number</span>
                <input
                  className="field-input"
                  defaultValue="jooatahan@gmail.com"
                />
              </label>

              <label className="field">
                <span className="field-label">Note</span>
                <textarea
                  className="field-input textarea"
                  defaultValue="Let’s do this"
                />
                <span className="chars">134 Characters Left</span>
              </label>
            </div>
          </section>

          {/* FOOTER ACTION BAR */}
          <footer className="footer">
            <button className="footer-back">‹ Back</button>
            <button className="primary">Transfer 2 Tickets</button>
          </footer>

          {/* BOTTOM NAV BAR (tab icons) */}
          <nav className="bottom-nav">
            <button className="nav-btn">
              <span className="nav-icon ticket" />
            </button>
            <button className="nav-btn">
              <span className="nav-icon home" />
            </button>
            <button className="nav-btn">
              <span className="nav-icon search" />
            </button>
          </nav>
        </div>

        {/* MOBILE-ONLY STYLE */}
        <style jsx>{`
          .mobile-root {
            margin: 0;
            padding: 0;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            background: #000;
            font-family: system-ui, -apple-system, BlinkMacSystemFont,
              "Segoe UI", sans-serif;
          }

          .screen {
            width: 100%;
            max-width: 430px;
            min-height: 100vh;
            background: #ffffff;
            display: flex;
            flex-direction: column;
          }

          .status-bar {
            height: 26px;
            padding: 0 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 11px;
          }

          .status-time {
            font-weight: 500;
          }

          .status-right {
            display: flex;
            align-items: center;
            gap: 5px;
          }

          .status-icon {
            width: 14px;
            height: 8px;
            border-radius: 2px;
            border: 1px solid #333;
          }

          .status-signal {
            width: 10px;
          }

          .status-wifi {
            border-radius: 999px;
          }

          .status-battery {
            position: relative;
          }

          .status-battery::after {
            content: "";
            position: absolute;
            right: -3px;
            top: 2px;
            width: 2px;
            height: 4px;
            background: #333;
            border-radius: 1px;
          }

          .header {
            padding: 8px 12px 14px;
            background: linear-gradient(135deg, #0053c2, #0076ff);
            display: flex;
            align-items: flex-start;
            gap: 8px;
            color: #fff;
          }

          .back-btn {
            border: none;
            background: transparent;
            font-size: 22px;
            color: #fff;
            padding: 2px 6px 0 0;
          }

          .header-text h1 {
            margin: 0;
            font-size: 16px;
            font-weight: 600;
          }

          .header-text p {
            margin: 2px 0 0;
            font-size: 12px;
            opacity: 0.92;
          }

          .content {
            flex: 1;
            padding: 12px 10px 86px;
            overflow-y: auto;
            background: #f5f6fa;
          }

          .ticket-card {
            background: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
            margin-bottom: 20px;
          }

          .ticket-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 14px;
            background: #005bce;
            color: #fff;
          }

          .ticket-title span {
            font-size: 16px;
            font-weight: 600;
          }

          .info-btn {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.8);
            background: transparent;
            color: #fff;
            font-size: 12px;
          }

          .ticket-meta {
            display: flex;
            justify-content: space-between;
            text-align: center;
            padding: 12px 14px;
            background: #005bce;
            color: #fff;
          }

          .col {
            flex: 1;
          }

          .meta-label {
            display: block;
            font-size: 11px;
            opacity: 0.85;
            letter-spacing: 0.04em;
          }

          .meta-value {
            display: block;
            margin-top: 1px;
            font-size: 16px;
            font-weight: 600;
          }

          .transfer-free {
            text-align: center;
            font-size: 13px;
            padding: 8px 0;
            background: #f2f6ff;
            color: #005bce;
            border-top: 1px solid rgba(0, 0, 0, 0.06);
            border-bottom: 1px solid rgba(0, 0, 0, 0.06);
          }

          .qr-area {
            padding: 18px 0 20px;
            display: flex;
            justify-content: center;
            background: #ffffff;
          }

          .qr-inner {
            width: 140px;
            height: 140px;
            border-radius: 6px;
            border: 4px solid #000;
            background: #fff;
            position: relative;
            overflow: hidden;
          }

          .qr-block {
            position: absolute;
            width: 40%;
            height: 40%;
            background: repeating-linear-gradient(
              45deg,
              #000,
              #000 4px,
              #fff 4px,
              #fff 8px
            );
          }

          .b1 {
            top: 8%;
            left: 8%;
          }

          .b2 {
            top: 8%;
            right: 8%;
          }

          .b3 {
            bottom: 8%;
            left: 8%;
          }

          .b4 {
            bottom: 8%;
            right: 8%;
          }

          .form {
            margin-top: 4px;
          }

          .selected {
            font-size: 14px;
            margin: 0 0 12px;
            font-weight: 500;
            color: #111;
          }

          .field {
            display: block;
            margin-bottom: 12px;
          }

          .field-label {
            display: block;
            font-size: 13px;
            margin-bottom: 4px;
            color: #111;
          }

          .field-input {
            width: 100%;
            font-size: 14px;
            padding: 10px 12px;
            border-radius: 6px;
            border: 1px solid #d3d5da;
            background: #ffffff;
            outline: none;
          }

          .field-input:focus {
            border-color: #005bce;
            box-shadow: 0 0 0 1px rgba(0, 91, 206, 0.2);
          }

          .textarea {
            resize: none;
            min-height: 70px;
          }

          .chars {
            display: block;
            text-align: right;
            font-size: 11px;
            margin-top: 4px;
            color: #999;
          }

          .footer {
            padding: 8px 10px 6px;
            background: #f5f5f7;
            display: flex;
            align-items: center;
            gap: 8px;
            box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.15);
          }

          .footer-back {
            border: none;
            background: transparent;
            font-size: 14px;
            padding: 8px 4px;
            color: #005bce;
          }

          .primary {
            flex: 1;
            border: none;
            border-radius: 6px;
            padding: 10px 12px;
            font-size: 14px;
            font-weight: 600;
            background: #0065ff;
            color: #fff;
          }

          .bottom-nav {
            height: 52px;
            background: #000000;
            display: flex;
            justify-content: space-around;
            align-items: center;
          }

          .nav-btn {
            border: none;
            background: transparent;
            padding: 0;
          }

          .nav-icon {
            width: 24px;
            height: 24px;
            border-radius: 6px;
            border: 2px solid #ffffff;
          }

          .ticket {
            border-radius: 10px;
          }

          .home {
            border-radius: 50%;
          }

          .search {
            border-style: dashed;
          }

          /* Hide desktop feel – keep it mobile-sized */
          @media (min-width: 768px) {
            .screen {
              margin: 16px auto;
              border-radius: 32px;
              overflow: hidden;
              box-shadow: 0 0 0 10px #000, 0 20px 40px rgba(0, 0, 0, 0.55);
            }
          }
        `}</style>
      </main>
    </>
  );
}
