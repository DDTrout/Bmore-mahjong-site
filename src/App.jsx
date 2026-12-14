import React from "react";

const logoSrc = "/BMM LOGO.png";
const registrationUrl = "https://forms.gle/o1Hwyrj5sqdB4cM27";

import "./events.css";

const venues = {
  peabody: ["Peabody Heights Brewery", "/Peabody Logo.png"],
  union: ["Union Craft Brewing", "/Union Craft Logo.png"],
  true: ["True Chesapeake", "/events/true.png"],
  books: ["La Petite Mort Books & Gifts", "/events/books.png"],
  pickles: ["Pickles Pub", "/events/pickles.png"],
  farmacy: ["Farmacy Brewing", "/events/farmacy.png"],
  pickett: ["Pickett Brewing Company", "/events/pickett.png"],
  harford: ["Harford Vineyard & Winery", "/events/harford.png"]
};

const groups = [
  {
    id: "open-play", title: "Monthly Open Play", subtitle: "at Bmore Mahjong’s Home Breweries", price: 25, openOnly: true,
    intro: "Comfortable playing on your own? Join us for monthly social games at our two home breweries.",
    rows: [
      ["peabody", "Open play", "01-11 02-08 04-05 06-07"],
      ["union", "Open play", "01-12 03-16 05-11"]
    ]
  },
  {
    id: "lessons", title: "Instructional Events & Lessons",
    intro: "New to American mahjong? Learn the tiles, how to read the card and how to play your first hand.",
    rows: [
      ["books", "Intro", "01-10"],
      ["farmacy", "Intro", "02-07"],
      ["union", "Intro", "02-16 04-13* 06-15"],
      ["peabody", "Intro", "03-08 05-10"]
    ]
  },
  {
    id: "pop-ups", title: "Pop-Up Events",
    intro: "Explore a new spot around town. Choose guided play for help with your hands or open play for independent games.",
    formats: [
      { id: "guided", title: "Intro & Guided Play Pop-Ups", price: 35, rows: [
        ["true", "", "01-05"],
        ["pickles", "Morning", "01-30"],
        ["pickett", "", "02-13 03-06"],
        ["harford", "", "03-21 05-23* 06-27*"]
      ] },
      { id: "independent", title: "Open Play Pop-Ups", price: 35, openOnly: true, rows: [
        ["pickett", "", "04-03 05-01 06-05"],
        ["books", "", "02-15"],
        ["pickles", "Morning", "03-13"],
        ["harford", "", "04-11"]
      ] }
    ]
  }
];

function EventDate({ value }) {
  const date = "2027-" + value.replace("*", "");
  return <time dateTime={date}>
    {new Date(date).toLocaleDateString("en-US", {weekday:"short", month:"short", day:"numeric", timeZone:"UTC"})}
    {value.endsWith("*") && <small> · Tentative</small>}
  </time>;
}

const months = ["January","February","March","April","May","June"];
const megaDate = "02-20";
const labels = {
  "open-play":"Monthly Open Play", lessons:"Intro Lesson",
  guided:"Intro & Guided Play", independent:"Open Play Pop-Up", collaborations:"Mega Mahj 2"
};

const calendarEntries = groups.flatMap(g => (g.formats ?? [g]).flatMap(group =>
  group.rows.flatMap(([venue, note, dates]) => dates.split(" ").map(value => ({
    value, venue: venues[venue][0], note: note === "Morning" ? note : "",
    kind: g.formats ? (group.openOnly ? "independent" : "guided") : g.id,
    target: "venue-" + (group.id || g.id) + "-" + venue, price: group.price
  })))
)).concat({value: megaDate, venue:"Mega Mahj 2 · Washington, DC", kind:"collaborations", target:"collaborations"})
  .sort((a,b) => a.value.localeCompare(b.value));

function EventCalendar() {
  return <details className="event-calendar" open>
    <summary>Calendar View</summary>
    <nav aria-label="Choose a month">
      {months.map(month => <a key={month} href={"#cal-"+month}>{month}</a>)}
    </nav>
    <div className="cal-key">
      {Object.entries(labels).map(([kind,label]) => <span key={kind}><i data-kind={kind}/>{label}</span>)}
      <span>* Tentative</span>
    </div>
    <div className="cal-grid">
      {months.map((month,index) => {
        const entries = calendarEntries.filter(e => Number(e.value.slice(0,2)) === index+1);
        const offset = new Date(2027,index,1).getDay();
        const count = new Date(2027,index+1,0).getDate();
        return <div className="cal-month" key={month} id={"cal-"+month}>
          <h3>{month} <small>2027</small></h3>
          <div className="cal-days">
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => <span key={d}>{d}</span>)}
            {Array.from({length:offset+count},(_,n) => {
              const day=n-offset+1;
              const event=entries.find(e => Number(e.value.slice(3,5)) === day);
              return event ? <a key={n} href={"#"+event.target} data-kind={event.kind}
                aria-label={[month,day,event.venue,labels[event.kind],event.value.endsWith("*")?"tentative":""].join(" ")}>
                {day}{event.value.endsWith("*") && "*"}
              </a> : <span key={n}>{day>0 ? day : ""}</span>;
            })}
          </div>
          <details className="month-list"><summary>View events ({entries.length})</summary>
          {entries.map(e => <a className="cal-row" key={e.value} href={"#"+e.target}>
            <span data-kind={e.kind}>{Number(e.value.slice(3,5))}</span>
            <div>{e.venue}
              <small>{labels[e.kind]}{e.price && " · $"+e.price}{e.note && " · Morning"}{e.value.endsWith("*") && " · Tentative"}</small>
            </div>
          </a>)}
          </details>
        </div>;
      })}
    </div>
    <a className="cal-top" href="#events">Back to event categories ↑</a>
  </details>;
}

function Events() {
  return <section id="events" className="schedule">
    <strong>JANUARY – JUNE 2027</strong>
    <h2>Upcoming Events</h2>
    <nav aria-label="Event categories">
      {groups.map(g => <a key={g.id} href={"#" + g.id}>{g.title}</a>)}
      <a href="#collaborations">Collaborations & Affiliate Codes</a>
    </nav>
    {groups.map(g => <section id={g.id} key={g.id}>
      <header><h3>{g.title}{g.subtitle && <span className="home-subtitle">{g.subtitle}</span>}</h3>{g.price && <b>${g.price} per person</b>}</header>
      <p>{g.intro}</p>
      {(g.formats ?? [g]).map(group => <div key={group.title}>
        {g.formats && <header className="format-header">
          <h4 className="format-title">{group.title}</h4>
          <b>${group.price} per person</b>
        </header>}
        {group.openOnly && <p className="play-note"><strong>OPEN PLAY ONLY</strong> You must already know how to play. This is not an instructional event.</p>}
        <div className="tables">
        {group.rows.map(([venue, format, dates]) => <article id={"venue-" + (group.id || g.id) + "-" + venue} key={venue + format}>
          <img src={venues[venue][1]} alt="" />
          <div>
            {format && <strong>{format}</strong>}
            <div className="venue-name">{venues[venue][0]}</div>
            <div className="dates">{dates.split(" ").map(d => <EventDate key={d} value={d}/>)}</div>
          </div>
        </article>)}
        </div>
      </div>)}
      <a className="book" href={registrationUrl} target="_blank" rel="noreferrer">Register for {g.title} ↗</a>
    </section>)}
    <section id="collaborations">
      <h3>Collaborations & Affiliate Codes</h3>
      <div className="mega">
        <a href="/events/mega.jpg"><img src="/events/mega.jpg" alt="View the full Mega Mahj 2 tournament flyer"/></a>
        <div>
          <strong>WASHINGTON, DC · {new Date("2027-"+megaDate).toLocaleDateString("en-US",{dateStyle:"full",timeZone:"UTC"}).toUpperCase()}</strong>
          <h3>Mega Mahj 2</h3>
          <p>Dock 5 at Union Market</p>
          <p>Play 16 competitive games for $95 or join the beginner-friendly recreational track for 12 games at $85.</p>
          <p>Save $10 at checkout with our affiliate code</p>
          <b>BMOREMAHJONG</b><br/>
          <a className="book" href="https://megamahj.com/" target="_blank" rel="sponsored noreferrer">Register at Mega Mahj ↗</a>
        </div>
      </div>
    </section>
    <EventCalendar />
  </section>;
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-[#fff7df]">
      <div className="fixed inset-0 pointer-events-none opacity-25">
        <div className="absolute -top-28 -left-28 h-96 w-96 rounded-full bg-[#f9c400] blur-3xl" />
        <div className="absolute top-1/4 -right-24 h-96 w-96 rounded-full bg-[#d90416] blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#f7d45a] blur-3xl" />
      </div>

      <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#top" className="flex items-center gap-3">
          <img src={logoSrc} alt="Bmore Mahjong logo" className="h-14 w-14 rounded-full object-cover ring-2 ring-[#f9c400]" />
          <span className="text-xl font-black tracking-tight">Bmore Mahjong</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-[#fff7df]/80 md:flex">
          <a href="#about" className="hover:text-[#f9c400]">About</a>
          <a href="#events" className="hover:text-[#f9c400]">Events</a>
          <a href="#private-events" className="hover:text-[#f9c400]">Private Events</a>
          <a href="#history" className="hover:text-[#f9c400]">History</a>
          <a href="#connect" className="hover:text-[#f9c400]">Connect</a>
        </nav>
      </header>

      <section id="top" className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_.9fr] md:py-24">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#f9c400]/40 bg-[#f9c400]/10 px-4 py-2 text-sm font-bold text-[#f9c400]">
            ✨ American Mahjong in Baltimore & beyond
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
            Mahjong is for everyone—
            <span className="text-[#f9c400]">not just your grandma.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#fff7df]/82 md:text-xl">
            Welcome to Bmore Mahjong, your go-to hub for all things American mahjong in Baltimore and beyond. We host welcoming events that bring people together across Charm City—one tile, one table, and one new connection at a time.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#events" className="rounded-full bg-[#f9c400] px-7 py-4 text-center font-black text-black shadow-lg shadow-[#f9c400]/20 transition hover:scale-[1.02]">
              See Upcoming Events
            </a>
            <a href="#connect" className="rounded-full border border-[#fff7df]/25 px-7 py-4 text-center font-black text-[#fff7df] transition hover:border-[#d90416] hover:bg-[#d90416]/20">
              Follow the Vibes
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#f9c400] via-[#d90416] to-[#111] opacity-70 blur-xl" />
          <div className="relative rounded-[2rem] border border-[#fff7df]/15 bg-black/70 p-6 shadow-2xl">
            <img src={logoSrc} alt="Bmore Mahjong logo" className="mx-auto w-full max-w-md rounded-[1.5rem] object-contain" />
          </div>
        </div>
      </section>

      <section id="about" className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] bg-[#fff7df] p-8 text-black md:col-span-2">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#d90416]">About Us</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">A table for everyone.</h2>
            <p className="mt-5 text-lg leading-8 text-black/75">
              We are passionate about hosting American Mahjong events and showing players of all ages, backgrounds, and experience levels just how fun, social, and engaging this game can be. Whether you are a total beginner or looking to sharpen your skills in a fun environment with outstanding people, you are in the right place.
            </p>
            <p className="mt-4 text-lg leading-8 text-black/75">
              Mahjong is not just your grandma’s game, it is for everyone. And we are here to prove it by creating community-centered events in and around Charm City.
            </p>
          </div>
          <div className="rounded-[2rem] border border-[#f9c400]/35 bg-[#f9c400]/10 p-8">
            <div className="text-4xl">🤝</div>
            <h3 className="mt-5 text-2xl font-black">Community connection</h3>
            <p className="mt-3 leading-7 text-[#fff7df]/75">
              New players, seasoned players, neighbors, friends, and curious drop-ins—Bmore Mahjong is here to help Baltimore gather, learn, laugh, and play.
            </p>
          </div>
        </div>
      </section>

      <Events />
      <section id="private-events" className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-[2rem] border border-[#f9c400]/35 bg-white/5 p-8 md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f9c400]">Private Events</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Bring Mahjong to your group.</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#fff7df]/75">
            Bmore Mahjong offers in-home instruction and Mahjong party hosting for small groups. Email us for more information and rates for private events.
          </p>
          <a href="mailto:bmoremahjong@gmail.com?subject=Private%20Mahjong%20Event" className="mt-7 inline-flex items-center justify-center rounded-full bg-[#f9c400] px-7 py-3 font-black text-black transition hover:scale-[1.02]">
            Ask About a Private Event ↗
          </a>
        </div>
      </section>

      <section id="history" className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-[2rem] bg-[#d90416] p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-[#fff7df]/80">Learn the roots</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">History of American Mahjong</h2>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-[#fff7df]/85">
                Want to know how American Mahjong became the game we play today? Explore the National Mah Jongg League for history, resources, and official card information.
              </p>
            </div>
            <a href="https://www.nationalmahjonggleague.org/" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fff7df] px-7 py-4 font-black text-black transition hover:scale-[1.02]">
              National Mah Jongg League ↗
            </a>
          </div>
        </div>
      </section>

      <section id="connect" className="relative mx-auto max-w-7xl px-6 py-16 pb-24">
        <div className="rounded-[2rem] border border-[#fff7df]/15 bg-white/5 p-8 md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f9c400]">Connect</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Follow, watch, message, play.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <a href="https://www.youtube.com/@BmoreMahjong" target="_blank" rel="noreferrer" className="rounded-2xl bg-[#111] p-5 transition hover:-translate-y-1 hover:bg-[#d90416]"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f9c400] text-sm font-black text-black">YT</div><h3 className="mt-4 font-black">YouTube</h3><p className="text-sm text-[#fff7df]/65">Videos & content</p></a>
            <a href="https://www.instagram.com/bmoremahjong/" target="_blank" rel="noreferrer" className="rounded-2xl bg-[#111] p-5 transition hover:-translate-y-1 hover:bg-[#d90416]"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f9c400] text-sm font-black text-black">IG</div><h3 className="mt-4 font-black">Instagram</h3><p className="text-sm text-[#fff7df]/65">Event updates</p></a>
            <a href="https://www.facebook.com/profile.php?id=61570779807266" target="_blank" rel="noreferrer" className="rounded-2xl bg-[#111] p-5 transition hover:-translate-y-1 hover:bg-[#d90416]"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f9c400] text-sm font-black text-black">FB</div><h3 className="mt-4 font-black">Facebook</h3><p className="text-sm text-[#fff7df]/65">Community posts</p></a>
            <a href="mailto:bmoremahjong@gmail.com" className="rounded-2xl bg-[#111] p-5 transition hover:-translate-y-1 hover:bg-[#d90416]"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f9c400] text-sm font-black text-black">@</div><h3 className="mt-4 font-black">Email</h3><p className="text-sm text-[#fff7df]/65">bmoremahjong@gmail.com</p></a>
          </div>
        </div>
      </section>
    </main>
  );
}



