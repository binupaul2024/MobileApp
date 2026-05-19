import { Image, useColorScheme } from "react-native";

//Images
import darkLogo from "../assets/img/logo_dark.png";
import lightLogo from "../assets/img/logo_light.png";

const ThemedLogo = ({ ...props }) => {
  const colorScheme = useColorScheme();

  const logo = colorScheme === "dark" ? darkLogo : lightLogo;

  return <Image source={logo} {...props}></Image>;
};

export default ThemedLogo;
