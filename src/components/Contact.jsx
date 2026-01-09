import React, { useRef, forwardRef } from 'react';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';

import { IoPersonSharp, IoCall } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Contact = forwardRef((props, ref) => {

  const form = useRef();

  const YOUR_SERVICE_ID = import.meta.env.VITE_YOUR_SERVICE_ID;
  const YOUR_TEMPLATE_ID = import.meta.env.VITE_YOUR_TEMPLATE_ID;
  const YOUR_PUBLIC_KEY = import.meta.env.VITE_YOUR_PUBLIC_KEY;

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      YOUR_SERVICE_ID,
      YOUR_TEMPLATE_ID,
      form.current,
      { publicKey: YOUR_PUBLIC_KEY }
    )
    .then(() => {
      Swal.fire({
        icon: "success",
        title: "Email sent!",
        showConfirmButton: false,
        timer: 1500,
      });
      form.current.reset();
    })
    .catch((error) => {
      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: error.text,
      });
    });
  };

  return (
    <section className="my-20 px-4 lg:px-16">
      <h1
        ref={ref}
        id="contacts"
        className="scroll-mt-32 text-5xl text-center mb-16 font-bold"
      >
        Contact
      </h1>

      <div className="flex flex-col lg:flex-row gap-12">

        {/* EMAIL FORM – VÄNSTER */}
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl mb-6 font-semibold text-center">
              Send me a message
            </h2>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                className="input w-full bg-[#fbf7f4]"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="input w-full bg-[#fbf7f4]"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className="input w-full bg-[#fbf7f4]"
              />

              <textarea
                name="message"
                placeholder="Please write your message here..."
                required
                className="textarea h-36 w-full bg-[#fbf7f4]"
              />

              <button
                type="submit"
                className="bg-[#cccccc] text-black px-8 py-4 text-xl rounded-md hover:opacity-90 transition"
              >
                Send Mail
              </button>
            </form>
          </div>
        </div>

        {/* CONTACT INFO – HÖGER */}
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-3xl lg:text-4xl mb-8 font-semibold">
            Contact information
          </h2>

          <div className="flex flex-col gap-6 text-lg">
            <div className="flex items-center gap-3">
              <IoPersonSharp className="text-3xl text-[#cccccc]" />
              <span>Gordana Milevska</span>
            </div>

            <div className="flex items-center gap-3">
              <FaLocationDot className="text-3xl text-[#cccccc]" />
              <span>Sverige, Helsingborg</span>
            </div>

            <div className="flex items-center gap-3">
              <IoCall className="text-3xl text-[#cccccc]" />
              <span>+460 000 000 00</span>
            </div>

            <div className="flex items-center gap-3">
              <MdEmail className="text-3xl text-[#cccccc]" />
              <span>Gordana.Milevska@gmail.com</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
});

export default Contact;
