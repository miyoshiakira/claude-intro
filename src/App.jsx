import './App.css'

function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="logo-container">
          <div className="logo">Claude</div>
        </div>
        <h1>Claude AIへようこそ</h1>
        <p className="subtitle">次世代の対話型AI アシスタント</p>
      </header>

      <main className="main-content">
        <section className="intro-section">
          <h2>Claudeとは？</h2>
          <p>
            ClaudeはAnthropicが開発した高度なAIアシスタントです。
            安全性、正確性、そして役立つ対話を重視して設計されています。
          </p>
        </section>

        <section className="features-section">
          <h2>主な特徴</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>自然な会話</h3>
              <p>人間らしい、流暢で文脈を理解した対話が可能です</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3>高度な推論</h3>
              <p>複雑な問題を分析し、論理的な解決策を提供します</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💻</div>
              <h3>コーディング支援</h3>
              <p>プログラミングのサポートやコードレビューが得意です</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>安全性重視</h3>
              <p>倫理的で安全なAIの使用を最優先にしています</p>
            </div>
          </div>
        </section>

        <section className="capabilities-section">
          <h2>できること</h2>
          <ul className="capabilities-list">
            <li>質問への回答と情報提供</li>
            <li>文章の作成と編集</li>
            <li>プログラミングのサポート</li>
            <li>データ分析と問題解決</li>
            <li>創造的なアイデア出し</li>
            <li>学習支援と説明</li>
          </ul>
        </section>

        <section className="cta-section">
          <h2>今すぐ始めよう</h2>
          <p>Claudeと対話を始めて、AIの力を体験してください</p>
          <a href="https://claude.ai" target="_blank" rel="noopener noreferrer" className="cta-button">
            Claude.aiにアクセス
          </a>
        </section>
      </main>

      <footer className="footer">
        <p>Powered by Anthropic Claude</p>
      </footer>
    </div>
  )
}

export default App
