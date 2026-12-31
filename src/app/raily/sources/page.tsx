import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Raily Data Sources — HA7CH",
  description: "Whose timetables, lines and live times Raily shows, and under which licences.",
};

type Row = { place: string; zh: string; credit: string; source: string; licence: string; licenceURL: string };

const general: Row[] = [
  {
    "place": "Lines and stations",
    "zh": "线路与车站",
    "credit": "© OpenStreetMap contributors",
    "source": "https://www.openstreetmap.org/copyright",
    "licence": "ODbL 1.0",
    "licenceURL": "https://opendatacommons.org/licenses/odbl/1-0/"
  },
  {
    "place": "Station list",
    "zh": "车站列表",
    "credit": "Trainline, trainline-eu/stations",
    "source": "https://github.com/trainline-eu/stations",
    "licence": "ODbL 1.0",
    "licenceURL": "https://opendatacommons.org/licenses/odbl/1-0/"
  },
  {
    "place": "China, timetable",
    "zh": "中国时刻表",
    "credit": "chinese-railway-gtfs",
    "source": "https://github.com/wensimehrp/chinese-railway-gtfs",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Weather",
    "zh": "天气",
    "credit": "MET Norway",
    "source": "https://api.met.no/doc/License",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  }
];

const timetables: Row[] = [
  {
    "place": "Australia, New South Wales",
    "zh": "澳大利亚 新南威尔士",
    "credit": "Transport for NSW",
    "source": "https://opendata.transport.nsw.gov.au/datalicence",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Australia, Victoria",
    "zh": "澳大利亚 维多利亚",
    "credit": "Transport Victoria, Department of Transport and Planning",
    "source": "https://opendata.transport.vic.gov.au/dataset/gtfs-schedule",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Bulgaria",
    "zh": "保加利亚",
    "credit": "БДЖ · livetransport.eu",
    "source": "https://gtfs.livetransport.eu/",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Canada",
    "zh": "加拿大",
    "credit": "VIA Rail Canada. Contains information licensed under the Open Government Licence – Canada.",
    "source": "https://www.viarail.ca/en/developer-resources",
    "licence": "OGL Canada 2.0",
    "licenceURL": "https://open.canada.ca/en/open-government-licence-canada"
  },
  {
    "place": "Czechia",
    "zh": "捷克",
    "credit": "CIS JŘ · Oběhy",
    "source": "https://motis.obehy.cz/get-feeds/",
    "licence": "CC0 1.0",
    "licenceURL": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  {
    "place": "Denmark",
    "zh": "丹麦",
    "credit": "Rejsekort & Rejseplan A/S",
    "source": "https://labs.rejseplanen.dk/hc/en-us/articles/24750139021341-Oversigt-over-udstillede-data",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Estonia",
    "zh": "爱沙尼亚",
    "credit": "Regionaal- ja Põllumajandusministeerium, Ühistranspordiregister",
    "source": "https://andmed.eesti.ee/datasets/uhistranspordiregistri-avaandmed",
    "licence": "CC BY-SA 3.0",
    "licenceURL": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    "place": "Finland",
    "zh": "芬兰",
    "credit": "Source: Fintraffic / digitraffic.fi, license CC 4.0 BY",
    "source": "https://www.digitraffic.fi/en/terms-of-service/",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "France",
    "zh": "法国",
    "credit": "SNCF Voyageurs",
    "source": "https://transport.data.gouv.fr/datasets/horaires-sncf",
    "licence": "ODbL 1.0",
    "licenceURL": "https://opendatacommons.org/licenses/odbl/1-0/"
  },
  {
    "place": "France, Italy",
    "zh": "法国、意大利",
    "credit": "Trenitalia France",
    "source": "https://transport.data.gouv.fr/datasets/horaires-des-trains-trenitalia-france",
    "licence": "Licence Ouverte 2.0",
    "licenceURL": "https://github.com/etalab/licence-ouverte/blob/master/LO.md"
  },
  {
    "place": "Eurostar",
    "zh": "欧洲之星",
    "credit": "Eurostar",
    "source": "https://transport.data.gouv.fr/datasets/eurostar-gtfs-plan-de-transport-et-temps-reel",
    "licence": "Licence Ouverte 2.0",
    "licenceURL": "https://github.com/etalab/licence-ouverte/blob/master/LO.md"
  },
  {
    "place": "European Sleeper",
    "zh": "欧洲卧铺列车",
    "credit": "European Sleeper, file by jbb",
    "source": "https://jbb.ghsq.de/gtfs/eu-es.gtfs.zip",
    "licence": "ODbL 1.0",
    "licenceURL": "https://opendatacommons.org/licenses/odbl/1-0/"
  },
  {
    "place": "Germany",
    "zh": "德国",
    "credit": "DELFI e.V.",
    "source": "https://www.opendata-oepnv.de/ht/de/organisation/delfi/startseite",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Ireland",
    "zh": "爱尔兰",
    "credit": "National Transport Authority",
    "source": "https://www.transportforireland.ie/transitData/PT_Data.html",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Italy, Italo",
    "zh": "意大利 Italo",
    "credit": "Italo · BusOne",
    "source": "https://proxy.busone.app/italo/readme",
    "licence": "BusOne data terms",
    "licenceURL": "https://proxy.busone.app/#data-terms"
  },
  {
    "place": "Korea",
    "zh": "韩国",
    "credit": "Korail, file by Mikołaj Kuranowski",
    "source": "https://mkuran.pl/gtfs/",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Malaysia",
    "zh": "马来西亚",
    "credit": "KTMB · data.gov.my",
    "source": "https://developer.data.gov.my/faq",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Morocco",
    "zh": "摩洛哥",
    "credit": "ONCF, file by oncf-gtfs-unofficial",
    "source": "https://github.com/orhazal/oncf-gtfs-unofficial",
    "licence": "ODbL 1.0",
    "licenceURL": "https://opendatacommons.org/licenses/odbl/1-0/"
  },
  {
    "place": "Netherlands",
    "zh": "荷兰",
    "credit": "OpenOV",
    "source": "https://gtfs.openov.nl/LICENSE.TXT",
    "licence": "CC0 1.0",
    "licenceURL": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  {
    "place": "Norway",
    "zh": "挪威",
    "credit": "Inneholder data under Norsk lisens for offentlige data (NLOD) tilgjengeliggjort av Entur AS",
    "source": "https://developer.entur.no/terms-of-service",
    "licence": "NLOD 2.0",
    "licenceURL": "https://data.norge.no/nlod/en/2.0"
  },
  {
    "place": "Poland",
    "zh": "波兰",
    "credit": "PKP PLK, file by Mikołaj Kuranowski (kasznia.net)",
    "source": "https://gtfs.kasznia.net/",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Romania",
    "zh": "罗马尼亚",
    "credit": "Conține informații publice în baza Licenței pentru Guvernare Deschisă v1.0 · S.C. Informatică Feroviară",
    "source": "https://data.gov.ro/dataset/c4f71dbb-de39-49b2-b697-5b60a5f299a2",
    "licence": "OGL-ROU 1.0, ODbL 1.0",
    "licenceURL": "https://data.gov.ro/base/images/logoinst/OGL-ROU-1.0.pdf"
  },
  {
    "place": "Slovakia",
    "zh": "斯洛伐克",
    "credit": "Železnice Slovenskej republiky",
    "source": "https://data.slovensko.sk/datasety/ebeeedf1-aca2-451a-bdc0-35d536714888",
    "licence": "CC BY 1.0",
    "licenceURL": "https://creativecommons.org/licenses/by/1.0/"
  },
  {
    "place": "Spain, Renfe",
    "zh": "西班牙 Renfe",
    "credit": "Origen de los datos: Renfe Operadora",
    "source": "https://data.renfe.com/dataset/horarios-de-alta-velocidad-larga-distancia-y-media-distancia",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Spain, iryo",
    "zh": "西班牙 iryo",
    "credit": "iryo, file by Clément Desouche",
    "source": "https://clementdesouche.fr/gtfs",
    "licence": "CC BY 4.0",
    "licenceURL": "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    "place": "Spain, OUIGO",
    "zh": "西班牙 OUIGO",
    "credit": "Powered by MITRAMS",
    "source": "https://www.transportes.gob.es/",
    "licence": "Licencia LDA",
    "licenceURL": "https://nap.transportes.gob.es/licencia-datos"
  },
  {
    "place": "Sweden",
    "zh": "瑞典",
    "credit": "Samtrafiken / Trafiklab",
    "source": "https://www.trafiklab.se/api/gtfs-datasets/gtfs-sverige-2/",
    "licence": "CC0 1.0",
    "licenceURL": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  {
    "place": "Switzerland",
    "zh": "瑞士",
    "credit": "opentransportdata.swiss",
    "source": "https://data.opentransportdata.swiss/en/dataset/timetable-2027-gtfs2020",
    "licence": "Terms of use",
    "licenceURL": "https://opentransportdata.swiss/en/terms-of-use/"
  },
  {
    "place": "Türkiye",
    "zh": "土耳其",
    "credit": "TCDD Taşımacılık, file by Yasin Karaaslan (tcdd-gtfs)",
    "source": "https://github.com/yasinkaraaslan/tcdd-gtfs",
    "licence": "MIT",
    "licenceURL": "https://github.com/yasinkaraaslan/tcdd-gtfs/blob/main/LICENSE"
  }
];

const live: Array<[string, string, string]> = [
  [
    "France",
    "SNCF",
    "https://transport.data.gouv.fr/datasets/horaires-sncf"
  ],
  [
    "Eurostar",
    "Eurostar",
    "https://transport.data.gouv.fr/datasets/eurostar-gtfs-plan-de-transport-et-temps-reel"
  ],
  [
    "Trenitalia France",
    "Trenitalia France",
    "https://transport.data.gouv.fr/datasets/horaires-des-trains-trenitalia-france"
  ],
  [
    "Netherlands",
    "OpenOV",
    "https://gtfs.openov.nl/LICENSE.TXT"
  ],
  [
    "Poland",
    "PKP PLK, kasznia.net",
    "https://gtfs.kasznia.net/"
  ],
  [
    "Norway",
    "Entur",
    "https://developer.entur.no/terms-of-service"
  ],
  [
    "Finland",
    "Fintraffic / digitraffic.fi",
    "https://www.digitraffic.fi/en/railway-traffic/"
  ],
  [
    "Switzerland",
    "opentransportdata.swiss, transport.opendata.ch",
    "https://transport.opendata.ch/licenses.html"
  ]
];

function Rows({ rows }: { rows: Row[] }) {
  return rows.map((row) => (
    <section key={row.place}>
      <h3>
        {row.place} <span lang="zh-Hans">{row.zh}</span>
      </h3>
      <p>
        <a className="basic-link" href={row.source}>{row.credit}</a>
        {" · "}
        <a className="basic-link" href={row.licenceURL}>{row.licence}</a>
      </p>
    </section>
  ));
}

export default function RailySources() {
  return (
    <main className="writing-page">
      <a href="/" className="writing-back">
        HA7CH
      </a>
      <article className="writing-article">
        <header className="writing-header">
          <h1 className="writing-title">Raily Data Sources</h1>
          <div className="writing-meta">
            <time dateTime="2026-12-31">Last updated December 31, 2026</time>
          </div>
        </header>
        <div className="writing-body legal-body">
          <section>
            <p>
              Raily is made possible by railways and volunteers who publish their data. We changed it for use in the
              app: timetables are converted, stations matched across countries and lines drawn along the tracks.
              Timetables were last collected on December 30, 2026. None of the publishers endorses Raily. On request we
              send a copy of the databases we derived from ODbL data: lawtedwu@gmail.com.
            </p>
            <p lang="zh-Hans">
              Raily 用到的数据来自公开数据的铁路公司和志愿者。我们为 app 做了处理：转换时刻表、对应各国的车站、沿轨道绘制线路。时刻表最近一次收集于
              2026 年 12 月 30 日。以上各方均不为 Raily 背书。由 ODbL 数据得到的数据库，可来信索取：lawtedwu@gmail.com。
            </p>
          </section>
          <Rows rows={general} />
          <h2>Timetables outside China 中国以外的时刻表</h2>
          <Rows rows={timetables} />
          <h2>Live times outside China 中国以外的实时时刻</h2>
          {live.map(([place, name, source]) => (
            <section key={place}>
              <p>
                {place}: <a className="basic-link" href={source}>{name}</a>
              </p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
