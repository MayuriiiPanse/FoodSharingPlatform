import Hero from "../components/Hero";
import Card from "../components/Card";

export default function Landing(){
  return (
    <>
      <Hero/>
      <section className="container grid cards">
        {[1,2,3].map((i)=>(<Card key={i} title="Rescue surplus food" tag="Impact">
          Reduce waste, feed communities, and track donations with live updates and chat.
        </Card>))}
      </section>
    </>
  );
}
