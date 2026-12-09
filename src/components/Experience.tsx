import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "Spaculus Software",
      role: "Senior Android Developer (Contract)",
      period: "July 2026 – Present",
      location: "Ahmedabad, Gujarat",
      description: [
        "Developed Android features using Kotlin, Jetpack Compose, and modern application architecture",
        "Integrated Zoom Video SDK for real-time meetings, call lifecycle management, and Picture-in-Picture (PiP)",
        "Implemented Socket.IO meeting events and AI-powered voice interactions using ElevenLabs WebSocket APIs",
        "Built microphone audio streaming, voice playback, and live speech captions; handled audio interruptions and background calls",
        "Integrated authentication, session, and application workflow APIs, plus Google Play Billing for subscriptions and token purchases",
        "Improved connection recovery, application stability, and release readiness"
      ]
    },
    {
      company: "3Shul Motors Pvt Ltd",
      role: "Senior Software Engineer",
      period: "May 2025 – April 2026",
      location: "Ahmedabad, Gujarat",
      description: [
        "Integrated BLE communication for reliable hardware interaction and low-latency data exchange",
        "Developed reusable UI components improving development speed and consistency",
        "Implemented Shorebird for Flutter OTA updates, enabling instant bug fixes without Play Store releases",
        "Collaborated with backend teams to design efficient APIs and improve response times",
        "Conducted code reviews and mentored developers while enforcing clean architecture principles",
        "Optimized rendering and state management improving performance across low-end devices"
      ]
    },
    {
      company: "Technource Pvt Ltd",
      role: "Senior Android & Flutter Developer",
      period: "February 2024 – April 2025",
      location: "Ahmedabad, Gujarat",
      description: [
        "Handled client requirements, planning, and end-to-end delivery of Android and Flutter apps",
        "Built scalable applications and collaborated with backend teams for API integration",
        "Maintained code quality through reviews and supported QA for stable releases",
        "Managed Play Store and App Store deployments while continuously improving performance"
      ]
    },
    {
      company: "Excellent Webworld",
      role: "Android Developer",
      period: "September 2022 – January 2024",
      location: "Ahmedabad, Gujarat",
      description: [
        "Worked on R&D projects involving ExoPlayer media streaming and BLE communication for IoT applications",
        "Handled requirements, estimation, testing, and coordination with firmware teams on BLE commands, FTP, and audio transfer",
        "Implemented solutions using RxBLE and Room DB, managed multiple BLE connections, and supported technical proposal inputs"
      ]
    },
    {
      company: "SpryBit",
      role: "Android Developer",
      period: "February 2022 – August 2022",
      location: "Ahmedabad, Gujarat",
      description: [
        "Improved performance and stability of BLE-based Android applications by fixing critical bugs",
        "Built Kotlin features using MVVM architecture and Jetpack Navigation",
        "Optimized BLE communication and reliable data handling across multiple characteristics"
      ]
    },
    {
      company: "Bluepixel Technologies LLP",
      role: "Android Developer",
      period: "November 2020 – February 2022",
      location: "Ahmedabad, Gujarat",
      description: [
        "Developed BLE Android applications for scanning, connection, and real-time device communication",
        "Integrated APIs and built custom views, responsive UI, theming, and localization",
        "Applied MVVM, researched NFC (N-Tag256), and managed Play Store releases"
      ]
    },
    {
      company: "Initiotechmedia",
      role: "Junior Android Developer",
      period: "September 2019 – March 2020",
      location: "Ahmedabad, Gujarat",
      description: [
        "Learned Android fundamentals and integrated APIs using Retrofit in Java",
        "Built UI layouts and worked with API responses to display data in the app",
        "Collaborated with the team to learn development practices and improve coding skills"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Work <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Experience</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Professional journey across 7 companies, delivering innovative mobile solutions
        </p>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-2 w-5 h-5 bg-primary rounded-full border-4 border-background shadow-glow" />
                  
                  <div className="gradient-card rounded-xl p-6 shadow-card border border-border hover:shadow-glow transition-all duration-300">
                    <div className="flex items-start justify-between flex-wrap gap-4 mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-primary font-semibold">
                          <Briefcase className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-accent font-medium">{exp.period}</div>
                        <div className="text-sm text-muted-foreground">{exp.location}</div>
                      </div>
                    </div>
                    
                    {exp.description.length > 0 && (
                      <ul className="space-y-2 mt-4">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="text-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
