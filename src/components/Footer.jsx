import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
      <aside>
         <Link className="text-3xl font-bold">
                  Quick<span className="text-blue-600">Bills</span>
                </Link>
        <p>
          MSK Industries Ltd.
          <br />
          Providing reliable tech since 1992
        </p>
      </aside>
      <nav>
        <h6 className="footer-title text-blue-600 font-bold text-xl">Get In Touch</h6>
        <Link className="link link-hover">Live Chat</Link>
        <Link className="link link-hover">Design</Link>
        <Link className="link link-hover">customerservice@upaybd.com <br />(For Customer Service only)</Link>
        <Link className="link link-hover">info@upaybd.com <br /> (For Media Queries)</Link>
        <Link className="link link-hover">
        09610916268</Link>
        <Link className="link link-hover">
        09610916268</Link>
        <Link className="link link-hover"> Dhaka, Bangladesh</Link>
        <Link className="link link-hover">Kushtia, Bangladesh</Link>

      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <Link className="link link-hover">About us</Link>
        <Link className="link link-hover">Contact</Link>
        <Link className="link link-hover">Jobs</Link>
        <Link className="link link-hover">Press kit</Link>
      </nav>
      <nav>
        <h6 className="footer-title">Legal</h6>
        <Link className="link link-hover">Terms of use</Link>
        <Link className="link link-hover">Privacy policy</Link>
        <Link className="link link-hover">Cookie policy</Link>
      </nav>
    </footer>
  );
};

export default Footer;
