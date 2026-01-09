
// import { useEffect, useState } from "react";
// import { ref, onValue } from "firebase/database";
// import { db } from "./firebase";
// import { Wind, Flame, Shield } from "lucide-react";
// import StatusBanner from "./components/StatusBanner";
// import MetricCard from "./components/MetricCard";
// import InfoPanel from "./components/InfoPanel";
// import { styles } from "./styles/appStyles";

// export default function App() {
//   const [data, setData] = useState({});
//   const [lastUpdate, setLastUpdate] = useState(null);

//   useEffect(() => {
//     document.body.style.margin = "0";
//     document.body.style.padding = "0";
//   }, []);

//   useEffect(() => {
//     const r = ref(db, "robots/R1/current");

//     return onValue(r, snap => {
//       const d = snap.val();
//       if (!d) return;

//       setData(d);
//       setLastUpdate(new Date());
//     });
//   }, []);

//   const getGasLevel = () => {
//     if (!data.gas) return "low";
//     const gasValue = parseInt(data.gas);
//     if (gasValue > 500) return "critical";
//     if (gasValue > 300) return "high";
//     if (gasValue > 150) return "medium";
//     return "low";
//   };

//   return (
//     <div style={styles.container}>
//       {/* Header */}
//       <div style={styles.header}>
//         <div style={styles.headerTop}>
//           <h1 style={styles.title}>🔥 CloudRover Control Center</h1>
//           <div style={styles.headerInfo}>
//             <div style={styles.robotId}>Robot ID: R1</div>
//             {lastUpdate && (
//               <div style={styles.lastUpdate}>
//                 Last update: {lastUpdate.toLocaleTimeString()}
//               </div>
//             )}
//           </div>
//         </div>

//         <StatusBanner status={data.status} />
//       </div>

//       {/* Metrics */}
//       <div style={styles.grid}>
//         <MetricCard
//           title="Gas Level"
//           value={data.gas || "---"}
//           unit="ppm"
//           icon={<Wind size={32} />}
//           status={getGasLevel()}
//           description="Air quality sensor"
//         />

//         <MetricCard
//           title="Flame Detection"
//           value={data.flame ? "DETECTED" : "CLEAR"}
//           icon={<Flame size={32} />}
//           status={data.flame ? "critical" : "low"}
//           description="Fire sensor status"
//         />

//         <MetricCard
//           title="System Status"
//           value={data.status || "UNKNOWN"}
//           icon={<Shield size={32} />}
//           status={data.status === "DANGER" ? "critical" : "low"}
//           description="Overall system health"
//         />
//       </div>

//       {/* Info Panels */}
//       <div style={styles.infoGrid}>
//         <InfoPanel
//           title="Safety Guidelines"
//           items={[
//             "Monitor gas levels continuously",
//             "Evacuate if flame detected",
//             "Keep emergency contacts ready",
//             "Follow safety protocols"
//           ]}
//         />

//         <InfoPanel
//           title="Threshold Values"
//           items={[
//             "Gas: Normal < 150 ppm",
//             "Gas: Warning > 300 ppm",
//             "Gas: Critical > 500 ppm",
//             "Flame: Any detection = Danger"
//           ]}
//         />

//         <InfoPanel
//           title="Quick Actions"
//           items={[
//             "Contact emergency services",
//             "Alert safety team",
//             "Activate ventilation",
//             "Shut down equipment"
//           ]}
//         />
//       </div>
//     </div>
//   );
// }




// import { useEffect, useState } from "react";
// import { ref, onValue } from "firebase/database";
// import { db } from "./firebase";
// import { Wind, Flame, Shield } from "lucide-react";
// import StatusBanner from "./components/StatusBanner";
// import MetricCard from "./components/MetricCard";
// import InfoPanel from "./components/InfoPanel";
// import { styles } from "./styles/appStyles";

// export default function App() {
//   const [data, setData] = useState({});
//   const [lastUpdate, setLastUpdate] = useState(null);
//   const [isOnline, setIsOnline] = useState(false);

//   useEffect(() => {
//     document.body.style.margin = "0";
//     document.body.style.padding = "0";
//   }, []);

//   useEffect(() => {
//     const r = ref(db, "robots/R1/current");

//     return onValue(r, snap => {
//       const d = snap.val();
//       if (!d) return;

//       setData(d);

//       if (d.time) {
//         const now = Date.now();
//         const age = now - d.time;
//         setIsOnline(age < 10000);        // 10 sec heartbeat
//         setLastUpdate(new Date(d.time));
//       } else {
//         setIsOnline(false);
//         setLastUpdate(null);
//       }
//     });
//   }, []);

//   const getGasLevel = () => {
//     if (data.gas === undefined || data.gas === null) return "low";
//     const gasValue = parseInt(data.gas);
//     if (gasValue > 500) return "critical";
//     if (gasValue > 300) return "high";
//     if (gasValue > 150) return "medium";
//     return "low";
//   };

//   const displayStatus = isOnline ? data.status : "OFFLINE";

//   return (
//     <div style={styles.container}>
//       {/* Header */}
//       <div style={styles.header}>
//         <div style={styles.headerTop}>
//           <h1 style={styles.title}>🔥 CloudRover Control Center</h1>
//           <div style={styles.headerInfo}>
//             <div style={styles.robotId}>Robot ID: R1</div>
//             {lastUpdate && (
//               <div style={styles.lastUpdate}>
//                 Last update: {lastUpdate.toLocaleTimeString()}
//               </div>
//             )}
//           </div>
//         </div>

//         <StatusBanner status={displayStatus} />
//       </div>

//       {/* Metrics */}
//       <div style={styles.grid}>
//         <MetricCard
//           title="Gas Level"
//           value={data.gas !== undefined ? data.gas : "---"}
//           unit="ppm"
//           icon={<Wind size={32} />}
//           status={getGasLevel()}
//           description="Air quality sensor"
//         />

//         <MetricCard
//           title="Flame Detection"
//           value={data.flame ? "DETECTED" : "CLEAR"}
//           icon={<Flame size={32} />}
//           status={data.flame ? "critical" : "low"}
//           description="Fire sensor status"
//         />

//         <MetricCard
//           title="System Status"
//           value={displayStatus}
//           icon={<Shield size={32} />}
//           status={
//             !isOnline
//               ? "warning"
//               : data.status === "DANGER"
//               ? "critical"
//               : "low"
//           }
//           description="Overall system health"
//         />
//       </div>

//       {/* Info Panels */}
//       <div style={styles.infoGrid}>
//         <InfoPanel
//           title="Safety Guidelines"
//           items={[
//             "Monitor gas levels continuously",
//             "Evacuate if flame detected",
//             "Keep emergency contacts ready",
//             "Follow safety protocols"
//           ]}
//         />

//         <InfoPanel
//           title="Threshold Values"
//           items={[
//             "Gas: Normal < 150 ppm",
//             "Gas: Warning > 300 ppm",
//             "Gas: Critical > 500 ppm",
//             "Flame: Any detection = Danger"
//           ]}
//         />

//         <InfoPanel
//           title="Quick Actions"
//           items={[
//             "Contact emergency services",
//             "Alert safety team",
//             "Activate ventilation",
//             "Shut down equipment"
//           ]}
//         />
//       </div>
//     </div>
//   );
// }





import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "./firebase";
import { Shield, Activity, Wifi } from "lucide-react";
import StatusBanner from "./components/StatusBanner";
import MetricCard from "./components/MetricCard";
import InfoPanel from "./components/InfoPanel";
import { styles } from "./styles/appStyles";

export default function App() {
  const [data, setData] = useState({});
  const [isOnline, setIsOnline] = useState(false);
  const [lastSeen, setLastSeen] = useState(null);

  useEffect(() => {
    const r = ref(db, "robots/R1/current");

    return onValue(r, snap => {
      const d = snap.val();
      if (!d) return;

      setData(d);

      if (d.time) {
        const age = Date.now() - d.time;
        setIsOnline(age < 10000);
        setLastSeen(new Date(d.time));
      } else {
        setIsOnline(false);
        setLastSeen(null);
      }
    });
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🔥 CloudRover Control Center</h1>
        <StatusBanner status={isOnline ? data.status : "OFFLINE"} />
      </div>

      <div style={styles.grid}>
        <MetricCard
          title="Cloud Status"
          value={isOnline ? data.status : "OFFLINE"}
          icon={<Shield size={32} />}
          status={
            !isOnline
              ? "warning"
              : data.status === "DANGER"
              ? "critical"
              : "low"
          }
          description="Filtered safety state"
        />

        <MetricCard
          title="ESP Status"
          value={data.espStatus || "UNKNOWN"}
          icon={<Activity size={32} />}
          status={
            data.espStatus === "FIRE_DETECTED"
              ? "critical"
              : data.espStatus === "GAS_DETECTED"
              ? "high"
              : "low"
          }
          description="Hardware sensor state"
        />

        <MetricCard
          title="Robot Link"
          value={isOnline ? "ONLINE" : "OFFLINE"}
          icon={<Wifi size={32} />}
          status={isOnline ? "low" : "warning"}
          description={
            lastSeen
              ? "Last seen " + lastSeen.toLocaleTimeString()
              : "No signal"
          }
        />

        <MetricCard
          title="Uptime"
          value={
            data.uptime
              ? Math.floor(data.uptime / 1000) + "s"
              : "---"
          }
          icon={<Activity size={32} />}
          status="low"
          description="Robot running time"
        />
      </div>

      <div style={styles.infoGrid}>
        <InfoPanel
          title="Detection Logic"
          items={[
            "ESP detects fire & gas",
            "Cloud validates pulses",
            "Noise is filtered",
            "Offline detection enabled"
          ]}
        />

        <InfoPanel
          title="System Health"
          items={[
            isOnline ? "Robot Online" : "Robot Offline",
            "MQTT Connected",
            "Firebase Live",
            "Cloud Backend Active"
          ]}
        />
      </div>
    </div>
  );
}
