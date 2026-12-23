import { Link } from "react-router-dom";

import { joinUrl } from "../data/site";

const JoinLink = ({ children, ...props }) =>
  joinUrl ? (
    <a href={joinUrl} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  ) : (
    <Link to="/contact" {...props}>
      {children}
    </Link>
  );

export default JoinLink;
