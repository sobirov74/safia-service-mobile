// global.d.ts
declare module "*.svg" {
  import { SvgProps } from "react-native-svg";
  const SvgComponent: React.FC<SvgProps>;
  export default SvgComponent;
}
