import logo from "@/assets/logo.png";
import Image from "next/image";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="py-8 text-center space-y-2">
      <Image
        src={logo}
        alt="logo"
        width={300}
        height={200}
        className="mx-auto"
      ></Image>
      <p>Journalism Without Fear or Favour</p>
      <p>{format(new Date(), "EEEE, MMM dd, yyyy")}</p>
    </div>
  );
};

export default Header;
