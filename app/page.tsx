import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Josiah's Portfolio
      </h1>
      <p className="mb-4">
        {`I am an undergraduate in the National University of Singapore undertaking a Degree in Robotics and Machine Intelligence. 
          Additionally, I have a Diploma in Mechatronics and Robotics from Singapore Polytechnic providing me with hands-on experience in automation and system integration. 
          My National Service as a Logistics Officer enhanced my leadership, organizational, and problem-solving skills in fast-paced environments. 
          Moreover, I have worked as an Assistant Engineer in Lincstech Circuits Pte Ltd managing interns while assisting in the Mechanical Process Engineering Department.
          I am eager to apply my technical expertise and continue growing professionally in the field of automation, robotics and people management.`}
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
