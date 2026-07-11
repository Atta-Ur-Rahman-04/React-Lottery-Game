import "./TicketNum.css";

export default function TicketNum({ num }) {
  // <span>{ticket[0]}</span> --> as first we are just printing like this in lottery so now we are returing but it will be num
  return <span className="ticketNum">{num}</span>;
}
