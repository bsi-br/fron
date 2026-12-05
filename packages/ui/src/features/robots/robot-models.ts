import robot01 from "../../assets/robots/robot-01.webp";
import robot02 from "../../assets/robots/robot-02.webp";
import robot03 from "../../assets/robots/robot-03.webp";
import robot04 from "../../assets/robots/robot-04.webp";
import robot05 from "../../assets/robots/robot-05.webp";
import robot06 from "../../assets/robots/robot-06.webp";
import robot07 from "../../assets/robots/robot-07.webp";
import robot08 from "../../assets/robots/robot-08.webp";
import robot09 from "../../assets/robots/robot-09.webp";
import robot10 from "../../assets/robots/robot-10.webp";
import robot11 from "../../assets/robots/robot-11.webp";
import robot12 from "../../assets/robots/robot-12.webp";

export interface RobotEye {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface RobotModel {
  source: string;
  eyes: readonly RobotEye[];
}

export const ROBOT_MODELS: readonly RobotModel[] = [
  {
    source: robot01,
    eyes: [
      { x: 0.4135, y: 0.2383, width: 0.0862, height: 0.095 },
      { x: 0.5909, y: 0.2383, width: 0.085, height: 0.095 },
    ],
  },
  {
    source: robot02,
    eyes: [
      { x: 0.4365, y: 0.2786, width: 0.0612, height: 0.0638 },
      { x: 0.5582, y: 0.2785, width: 0.06, height: 0.0638 },
    ],
  },
  {
    source: robot03,
    eyes: [
      { x: 0.4147, y: 0.2753, width: 0.085, height: 0.0925 },
      { x: 0.584, y: 0.275, width: 0.0838, height: 0.0925 },
    ],
  },
  {
    source: robot04,
    eyes: [
      { x: 0.4495, y: 0.285, width: 0.055, height: 0.0563 },
      { x: 0.547, y: 0.2849, width: 0.055, height: 0.0563 },
    ],
  },
  {
    source: robot05,
    eyes: [
      { x: 0.433, y: 0.2425, width: 0.0525, height: 0.0537 },
      { x: 0.5621, y: 0.2426, width: 0.0525, height: 0.0537 },
    ],
  },
  {
    source: robot06,
    eyes: [
      { x: 0.4329, y: 0.2577, width: 0.0563, height: 0.0587 },
      { x: 0.564, y: 0.2577, width: 0.0563, height: 0.0575 },
    ],
  },
  {
    source: robot07,
    eyes: [
      { x: 0.4088, y: 0.2351, width: 0.0887, height: 0.0925 },
      { x: 0.5898, y: 0.2352, width: 0.0862, height: 0.0925 },
    ],
  },
  {
    source: robot08,
    eyes: [
      { x: 0.4308, y: 0.2051, width: 0.06, height: 0.0612 },
      { x: 0.5669, y: 0.205, width: 0.06, height: 0.0612 },
    ],
  },
  {
    source: robot09,
    eyes: [
      { x: 0.4104, y: 0.2302, width: 0.0875, height: 0.0963 },
      { x: 0.5909, y: 0.2303, width: 0.0862, height: 0.0963 },
    ],
  },
  {
    source: robot10,
    eyes: [
      { x: 0.4127, y: 0.2409, width: 0.0862, height: 0.0938 },
      { x: 0.5905, y: 0.241, width: 0.085, height: 0.0963 },
    ],
  },
  {
    source: robot11,
    eyes: [
      { x: 0.4088, y: 0.205, width: 0.0912, height: 0.1013 },
      { x: 0.5944, y: 0.2064, width: 0.09, height: 0.1025 },
    ],
  },
  {
    source: robot12,
    eyes: [
      { x: 0.4196, y: 0.2559, width: 0.0813, height: 0.0912 },
      { x: 0.5855, y: 0.2568, width: 0.0788, height: 0.09 },
    ],
  },
];
