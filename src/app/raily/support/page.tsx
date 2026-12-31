import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Raily Support — HA7CH",
  description: "Help and contact information for Raily, the rail companion app.",
  openGraph: {
    title: "Raily Support",
    description:
      "Help and contact information for Raily, the rail companion app.",
    url: "https://ha7ch.com/raily/support",
    siteName: "HA7CH",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Raily Support",
    description:
      "Help and contact information for Raily, the rail companion app.",
  },
};

const faqEn: Array<{ q: string; a: string }> = [
  {
    q: "Train data looks wrong or outdated.",
    a: "Raily reads from public 12306 sources. If the official 12306 site shows different info, please email us with the train number and date and we'll investigate.",
  },
  {
    q: "Live Activity isn't appearing on the lock screen.",
    a: "Make sure Live Activities are enabled in iOS Settings → Raily → Live Activities, and that Focus modes aren't suppressing them.",
  },
  {
    q: "How do I switch language?",
    a: "Profile → Settings → Language. Raily has its own EN / 中文 toggle that's independent from your iPhone's system language.",
  },
  {
    q: "How do I delete my data?",
    a: "Trips live on your iPhone and, with iCloud sync on, in your own iCloud. If you joined Raily Friends, open Friends and choose Leave Raily Friends before you delete the app: that removes your name, connections and shared trips from our server at once. Trips registered for alerts are removed when you delete them, or shortly after arrival. For anything else, email us.",
  },
];

const faqZh: Array<{ q: string; a: string }> = [
  {
    q: "列车数据显示错误或过时。",
    a: "Raily 读取公开的 12306 数据源。如果官方 12306 显示的信息不同,请把列车号和日期发邮件给我们,我们会跟进。",
  },
  {
    q: "锁屏上看不到 Live Activity。",
    a: "请确认 iOS 设置 → Raily → Live Activities 已开启,并且 Focus(专注)模式没有屏蔽它。",
  },
  {
    q: "怎么切换语言?",
    a: "Profile → Settings → Language。Raily 有自己的中英切换,独立于 iPhone 系统语言。",
  },
  {
    q: "如何删除我的数据?",
    a: "行程保存在你的 iPhone 上；打开 iCloud 同步后，也保存在你自己的 iCloud 里。如果加入过 Raily 好友，请在卸载前到好友页选择「退出 Raily 好友」，你的名字、好友关系和共享的行程会立即从服务器删除。为提醒登记的行程，在你删除它或列车到达后不久就会删除。其他情况请发邮件给我们。",
  },
];

export default function RailySupport() {
  return (
    <main className="writing-page">
      <a href="/" className="writing-back">
        HA7CH
      </a>
      <article className="writing-article">
        <header className="writing-header">
          <h1 className="writing-title">Raily Support</h1>
          <div className="writing-meta">
            <time dateTime="2026-12-31">Last updated December 31, 2026</time>
          </div>
        </header>
        <div className="writing-body legal-body">
          <section>
            <p>
              Need help with Raily? Email{" "}
              <a className="basic-link" href="mailto:lawtedwu@gmail.com">
                lawtedwu@gmail.com
              </a>{" "}
              — typical response within 24 hours.
            </p>
          </section>

          <h2>Common questions</h2>
          {faqEn.map((item, i) => (
            <section key={`en-${i}`}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </section>
          ))}

          <hr className="legal-rule" aria-hidden="true" />

          <section className="legal-zh-intro">
            <h2>Raily 帮助</h2>
            <p className="legal-meta">最后更新 2026-12-31</p>
          </section>
          <section>
            <p>
              需要帮助?发邮件至{" "}
              <a className="basic-link" href="mailto:lawtedwu@gmail.com">
                lawtedwu@gmail.com
              </a>
              ,通常 24 小时内回复。
            </p>
          </section>

          <h2>常见问题</h2>
          {faqZh.map((item, i) => (
            <section key={`zh-${i}`}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
