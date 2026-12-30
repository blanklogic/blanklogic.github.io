export default function About() {
  return <section id="about" className="shell section bio">
    <div>
      <h2>About me</h2>
      <p>Playing MapleStory made me curious about what happened on the server behind the game. That curiosity drew me to programming.</p>
      <p>After a diploma in Aerospace Electronics with Business Management at Ngee Ann Polytechnic, I joined NUS College and started studying Computer Science at the National University of Singapore. I specialise in Networking and Software Engineering and expect to graduate in 2027.</p>
      <p>The NUS Overseas Colleges Toronto-Waterloo programme took me to Canada, where I worked at Monark. I also spent a semester on exchange at UNC Chapel Hill in 2026.</p>
      <p>Back in Singapore, I’m always up for a walk, a good matcha or a conversation about penguins.</p>
    </div>
    <img src="/portrait-400.webp" srcSet="/portrait-400.webp 400w, /portrait-800.webp 800w"
      sizes="(max-width: 740px) 88vw, 320px" loading="lazy" width="400" height="533"
      alt="Jaymeson standing between the Canadian and Singaporean flags" />
  </section>;
}
