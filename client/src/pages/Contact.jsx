import { API_URL } from "../config";
import { useState } from "react";
import { useAuth } from "../store/auth";

const URL = `${API_URL}/api/form/contact`;

const defaultContectFormData = {
  username: "",
  email: "",
  message: "",
};

export const Contact = () => {
  const [contact, setContact] = useState({ defaultContectFormData });

  const [userData, setUserData] = useState(true);

  const { user } = useAuth();

  if (userData && user) {
    setContact({
      username: user.username,
      email: user.email,
      message: "",
    });
    setUserData(false);
  }
  const handleInput = (evt) => {
    // console.log(evt);
    let name = evt.target.name;
    let value = evt.target.value;

    setContact({
      ...contact,
      [name]: value,
    });
    // console.log(evt);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(contact);

    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contact),
      });

      if (response.ok) {
        setContact({ message: "" });
        const data = await response.json();
        console.log(data);
        alert("message send");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <section>
        <main>
          <div className="section-contact">
            <div className="contact-content container">
              <h1> Contact Us</h1>
            </div>
            <div className="container grid grid-two-cols">
              <div className="contact-image">
                <img
                  src="./Images/Contact1.png"
                  alt=""
                  height="310"
                  width="510"
                />
              </div>

              <section className="contact-form">
                {/* lets tackle contact form */}

                <form onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      name="username"
                      placeholder="enter username"
                      id="username"
                      required
                      autoComplete="off"
                      value={contact.username}
                      onChange={handleInput}
                    />
                  </div>
                  <div>
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="enter email address "
                      required
                      autoComplete="off"
                      value={contact.email}
                      onChange={handleInput}
                    />
                  </div>
                  <div>
                    <label htmlFor="message">Message</label>
                    <textarea
                      name="message"
                      id="message"
                      cols="38"
                      rows="5"
                      value={contact.message}
                      onChange={handleInput}
                    ></textarea>
                  </div>

                  <div>
                    <button type="submit" className="btn btn-submit">
                      Submit
                    </button>
                  </div>
                </form>
              </section>
            </div>
          </div>
        </main>

        <section>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d3939.6810409686886!2d75.86411592831445!3d22.685079945194694!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1707290949529!5m2!1sen!2sin"
            width="100%"
            height="250"
            // style={border:0}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </section>
      </section>
    </>
  );
};
