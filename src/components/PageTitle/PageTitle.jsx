// PageTitle.jsx — A REUSABLE PAGE TITLE COMPONENT
// Use this at the top of a page for the main heading.
// It accepts one prop:
//   - title: the heading text (e.g. "Pricing", "Settings")

import './PageTitle.css';

function PageTitle({ title }) {
    return (
        <h1 className="page-title">{title}</h1>
    );
}

export default PageTitle;
