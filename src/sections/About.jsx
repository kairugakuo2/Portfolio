import myImage from '../assets/me.jpeg'

export default function About() {
  return <div className="bio">
    <img src={myImage.src} alt="Gakuo Kairu" />
    <p>Hi, I’m Gakuo. I’m studying computer science at the University of Oklahoma with a minor in management information systems. I expect to graduate in May 2027.</p>
    <p>At Argo Data, I work on how services authenticate requests. I’m also on the founding team of Vigil, a live esports scores app.</p>
    <p>I lead OU’s Google Developer Group. Away from the keyboard, I like cooking and playing video games.</p>
  </div>
}
