"use client";

import { Mail, Moon } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { Choices } from "./choices";
import { enquiryHref, roomTypes, stayAreas, stayDates } from "./page-content";

const lastDay = stayDates.length - 1;

export function StayPlanner() {
  const [areaName, setArea] = useState(stayAreas[0].name);
  const [arrive, setArrive] = useState(1);
  const [leave, setLeave] = useState(6);
  const [room, setRoom] = useState(roomTypes[0]);
  const area = stayAreas.find(item => item.name === areaName)!;
  const nights = leave - arrive;
  const stay = `${nights} ${nights === 1 ? "night" : "nights"}`;

  return (
    <div className="stay-grid">
      <div className="stay-areas">
        <Choices legend="Pick an area" name="area" options={stayAreas.map(item => item.name)} value={areaName} onChange={setArea} />
        <div className="stay-area card card-gradient" aria-live="polite">
          <div key={areaName} className="swap"><h3>{area.best}</h3><p>{area.text}</p></div>
          <dl>
            {Object.entries(area.scores).map(([label, score]) => (
              <div key={label}><dt>{label}</dt><dd><span className="visually-hidden">{score} out of 5</span><i aria-hidden="true" style={{ "--score": score / 5 } as CSSProperties} /></dd></div>
            ))}
          </dl>
        </div>
      </div>
      <div className="stay-card">
        <h3>Your stay</h3>
        <div className="stay-dates">
          <div className="field">
            <label htmlFor="arrive">Arrive</label>
            <select id="arrive" className="control" value={arrive} onChange={event => { const day = Number(event.target.value); setArrive(day); if (leave <= day) setLeave(day + 1); }}>
              {stayDates.slice(0, lastDay).map((date, index) => <option key={date} value={index}>{date}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="leave">Leave</label>
            <select id="leave" className="control" value={leave} onChange={event => setLeave(Number(event.target.value))}>
              {stayDates.map((date, index) => index > arrive && <option key={date} value={index}>{date}</option>)}
            </select>
          </div>
        </div>
        <ol className="night-strip" aria-hidden="true">
          {stayDates.map((date, index) => <li key={date} data-on={index >= arrive && index < leave} data-conference={index >= 2 && index <= 6}>{date.split(" ")[0]}</li>)}
        </ol>
        <p className="night-key" aria-hidden="true">Gold marks the conference days</p>
        <div className="field">
          <label htmlFor="room">Room</label>
          <select id="room" className="control" value={room} onChange={event => setRoom(event.target.value)}>{roomTypes.map(type => <option key={type}>{type}</option>)}</select>
        </div>
        <p className="stay-total" role="status"><Moon size={22} aria-hidden="true" /><strong>{nights}</strong> {nights === 1 ? "night" : "nights"} near {areaName}</p>
        <a className="button button-gold" href={enquiryHref("Accommodation enquiry", [
          "Please help me with accommodation.", "", `Area: ${areaName}`, `Arrive: ${stayDates[arrive]} 2027`, `Leave: ${stayDates[leave]} 2027 (${stay})`, `Room: ${room}`,
        ])}><Mail size={18} aria-hidden="true" /> Email this request</a>
        <small>This opens your email app. It does not book a room.</small>
      </div>
    </div>
  );
}
