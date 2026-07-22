import { Async } from "./Yuu API/Async";
import { DefaultAudio } from "./Yuu API/Audio/DefaultAudio";
import { Color } from "./Yuu API/Basic Types/Color";
import { Quaternion } from "./Yuu API/Basic Types/Quaternion";
import { Vector3 } from "./Yuu API/Basic Types/Vector3";
import { Entity } from "./Yuu API/Entity";
import { overTime } from "./Yuu API/MotionOverTime";
import { registerStart } from "./Yuu API/RegisterStart";
import { spawnPrimitive } from "./Yuu API/SpawnPrimitive";


// registerStart(start);
// function start() {
//   const spinAudio = spawnPrimitive.cube(Vector3.up, new Vector3(0.5, 0.5, 0.5), Quaternion.one, Color.randomHue(), 0.75, false, 'Animated', undefined);

//   spinAudio.audio.createFromFilePath(DefaultAudio.filePaths.instruments.drums.cowBell, true);

//   spinAudio.audio.emissionAngle.enabled.set(true);
//   spinAudio.audio.emissionAngle.filter.set(1);

//   Async.setIntervalStartNow(() => { spinAudio.audio.play(); }, 350);

//   Async.setIntervalStartNow(() => { spin(spinAudio); }, 2_000);
// }

// let i = 0;

// function spin(spinAudio: Entity) {
//   i += 0.5;

//   overTime.rotateTo.start(spinAudio, Quaternion.fromEuler(new Vector3(0, i * Math.PI, 0)), 2_000);
// }