import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Raily Privacy Policy — HA7CH",
  description:
    "What Raily keeps on your iPhone, what its server receives, for how long, and how to delete it.",
  openGraph: {
    title: "Raily Privacy Policy",
    description:
      "What Raily keeps on your iPhone, what its server receives, for how long, and how to delete it.",
    url: "https://ha7ch.com/raily/privacy",
    siteName: "HA7CH",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Raily Privacy Policy",
    description:
      "What Raily keeps on your iPhone, what its server receives, for how long, and how to delete it.",
  },
};

const lastUpdated = "December 31, 2026";

const en: Array<{ heading?: string; body: string }> = [
  {
    body: "Your trips are stored on your iPhone and, if you turn on iCloud sync, in your own iCloud, which we cannot read. Some features need Raily’s server. This page says what the server receives, why, how long it is kept and how to delete it. We do not sell data, show ads or track you across apps and websites.",
  },
  {
    heading: "Live Activities and trip alerts",
    body: "To update the Lock Screen and send alerts, the app registers a trip on our server: train, stations, times, delays, seat number, language, alert settings and the push tokens of your device. The entry is deleted shortly after the train has arrived, or when you delete the trip.",
  },
  {
    heading: "Raily Friends",
    body: "Only if you join: the name you type, whom you are connected with, a push token, and your upcoming trips (train, stations, times and delays; never seat, price or notes). Only friends who accepted a personal invite see them. Shared trips are deleted 24 hours after arrival, invites after 72 hours. Your name and connections stay until you choose Leave Raily Friends in the app, which deletes all of it at once. Deleting the app alone does not.",
  },
  {
    heading: "Adding trips from an AI assistant or terminal",
    body: "Only if you use the command in Settings: anyone who holds its token can add trips and read your upcoming ones, including the seat. Delivered trips are deleted 7 days after your phone has picked them up. You can replace the token in Settings at any time.",
  },
  {
    heading: "Usage counts",
    body: "When a train is added, the app sends its number, the time and a random number that stands for the installation. The server keeps the train number and the day it was added, and the random number only in a scrambled form, so an entry cannot be traced back to you. These counts are not deleted automatically. You can turn this off in Settings, Trip Data.",
  },
  {
    heading: "Services that answer your searches",
    body: "For trains in China the app asks 12306.cn, m.suanya.com and api.rail.re directly, with train number, stations and date. As with every web request, these services see your IP address. Trains in other countries, Caltrain and the weather (MET Norway) are asked through our server, so those sources do not see you. Apple Maps draws the map and, for Time to Leave, works out the way to the station from your location or the address you saved.",
  },
  {
    heading: "What never leaves your device",
    body: "Your location is used on the device to show the train’s position and is never sent to our server. The same goes for your profile picture, saved address and notes.",
  },
  {
    heading: "Children",
    body: "Raily is suitable for general audiences and is not directed at children under 13.",
  },
  {
    heading: "Changes",
    body: "If this policy changes, we will update the date at the top of this page. Material changes will also be noted in the app’s release notes.",
  },
  {
    heading: "Contact",
    body: "Questions, or a request to see or delete what the server holds about you: lawtedwu@gmail.com.",
  },
];

const zh: Array<{ heading?: string; body: string }> = [
  {
    body: "你的行程保存在你的 iPhone 上；如果打开了 iCloud 同步，也会保存在你自己的 iCloud 里，我们读不到。有些功能需要用到 Raily 的服务器。本页说明服务器会收到什么、为什么需要、保留多久、怎么删除。我们不出售数据，不放广告，也不会跨 app 或网站追踪你。",
  },
  {
    heading: "实时活动与行程提醒",
    body: "为了更新锁屏和发送提醒，app 会把这趟行程登记到我们的服务器：车次、车站、时刻、晚点、座位号、语言、提醒设置，以及设备的推送标识。列车到达后不久，或你删除这趟行程时，这条记录就会删除。",
  },
  {
    heading: "Raily 好友",
    body: "只有加入后才会用到：你填写的名字、你和谁互为好友、推送标识，以及接下来的行程（车次、车站、时刻和晚点，不含座位、票价和备注）。只有接受了你个人邀请的好友能看到。共享的行程在到达 24 小时后删除，邀请 72 小时后失效并删除。名字和好友关系会一直保留，直到你在 app 里选择「退出 Raily 好友」，届时会立即全部删除。只卸载 app 不会删除这些内容。",
  },
  {
    heading: "用 AI 助手或终端添加行程",
    body: "只有使用设置里的命令时才会用到：持有其中密钥的人可以添加行程，也能读到你接下来的行程，包括座位。送达的行程在手机收取 7 天后删除。你可以随时在设置里更换密钥。",
  },
  {
    heading: "使用统计",
    body: "添加列车时，app 会发送车次、添加时间和一个代表本次安装的随机编号。服务器保存车次和添加日期，随机编号只以打乱后的形式保存，因此无法追溯到你本人。这些计数不会自动删除。你可以在「设置 › 行程数据」里关闭。",
  },
  {
    heading: "为你查询的服务",
    body: "查询中国的列车时，app 会直接访问 12306.cn、m.suanya.com 和 api.rail.re，发送车次、车站和日期。和所有网络请求一样，这些服务能看到你的 IP 地址。其他国家的列车、Caltrain 和天气（挪威气象局）由我们的服务器代为查询，这些来源看不到你。地图由 Apple 地图提供；使用「出发时间」时，它会根据你的位置或你保存的地址计算去车站的路线。",
  },
  {
    heading: "不会离开设备的内容",
    body: "你的位置只在设备上用来显示列车所在的地方，不会发送到我们的服务器。头像、保存的地址和备注也一样。",
  },
  {
    heading: "儿童",
    body: "Raily 面向所有年龄段用户，并非专为 13 岁以下儿童设计。",
  },
  {
    heading: "变更",
    body: "如本政策有变更，我们会更新本页顶部的日期。重大变更也会在 app 更新说明中标注。",
  },
  {
    heading: "联系",
    body: "有问题，或想查看、删除服务器上与你有关的内容，请发邮件至 lawtedwu@gmail.com。",
  },
];

export default function RailyPrivacy() {
  return (
    <main className="writing-page">
      <a href="/" className="writing-back">
        HA7CH
      </a>
      <article className="writing-article">
        <header className="writing-header">
          <h1 className="writing-title">Raily Privacy Policy</h1>
          <div className="writing-meta">
            <time dateTime="2026-12-31">Last updated {lastUpdated}</time>
          </div>
        </header>
        <div className="writing-body legal-body">
          {en.map((section, i) => (
            <section key={`en-${i}`}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              <p>{section.body}</p>
            </section>
          ))}

          <hr className="legal-rule" aria-hidden="true" />

          <section className="legal-zh-intro">
            <h2>Raily 隐私政策</h2>
            <p className="legal-meta">最后更新 2026-12-31</p>
          </section>
          {zh.map((section, i) => (
            <section key={`zh-${i}`}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
