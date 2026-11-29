import { profile } from '../data/profile';

function Footer(){
    return(
    <footer id = "footer" className="bg-light text-center py-3">
        <p className="mb-0">Copyright © {profile.name}. All Rights Reserved.</p>
    </footer>);
}

export default Footer;