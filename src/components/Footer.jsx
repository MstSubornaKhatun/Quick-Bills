import React from "react";
import { Link } from "react-router";
import { MdAlternateEmail, MdOutlineMarkUnreadChatAlt } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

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
        <h6 className="footer-title text-blue-600 font-bold text-xl">
          Get In Touch
        </h6>
        <div className="flex">
          <MdOutlineMarkUnreadChatAlt size={21} className="mt-1 pr-1" />
          <Link className="link link-hover">Live Chat</Link>
        </div>
        <div className="flex">
          <MdAlternateEmail size={21} className="mt-1 pr-1" />
          <Link className="link link-hover">
            customerservice@quikbillsbd.com <br />
            (For Customer Service only)
          </Link>
        </div>
        <div className="flex">
          <FaPhoneAlt size={21} className="mt-1 pr-1" />
          <Link className="link link-hover">0100000000</Link>
        </div>
        <div className="flex">
          <FaLocationDot size={18} className="mt-1 pr-1" />
          <Link className="link link-hover"> Dhaka, Bangladesh</Link>
        </div>
        <div className="flex">
          <FaLocationDot size={18} className="mt-1 pr-1" />
          <Link className="link link-hover">Kushtia, Bangladesh</Link>
        </div>
      </nav>
      <nav>
        <h6 className="footer-title text-blue-600 font-bold text-xl">
          Company
        </h6>
        <Link className="link link-hover">About us</Link>
        <Link className="link link-hover">Contact</Link>
        <Link className="link link-hover">Jobs</Link>
        <Link className="link link-hover">Press kit</Link>
      </nav>
      <nav>
        <h6 className="footer-title text-blue-600 font-bold text-xl">Legal</h6>
        <Link className="link link-hover">Terms of use</Link>
        <Link className="link link-hover">Privacy policy</Link>
        <Link className="link link-hover">Cookie policy</Link>
      </nav>
    </footer>
  );
};

export default Footer;
