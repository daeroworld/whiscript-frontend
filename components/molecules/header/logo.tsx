import Text from "../../atoms/text";

import Logo from "../../atoms/logo";
import Link from "next/link";


export default function NavLogo() {
  return (
    <div className="flex items-center space-x-2">
        <Link href="/">
            <Logo/>
        </Link>
        <Text variant='h1'className='title' >
          자막 자동 생성기
        </Text>
        </div>
  );
}