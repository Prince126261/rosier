import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Store from "./Pages/Store";
import Community from "./Pages/Community";
import Contact from "./Pages/Contact";
import Story from "./Pages/Story";
import Nav from "./Components/Common/Nav";
import Shop from "./Pages/Shop";


const App = () => {
          return (
                    <div>
                              <Nav />
                              <Routes>
                                        <Route path="/" element={<Home />} />
                                        <Route
                                                  path="/store"
                                                  element={<Store />}
                                        />
                                        <Route
                                                  path="/community"
                                                  element={<Community />}
                                        />
                                        <Route
                                                  path="/contact"
                                                  element={<Contact />}
                                        />
                                        <Route
                                                  path="/story"
                                                  element={<Story />}
                                        />
                                        <Route path="/shop" element={<Shop />} />
                              </Routes>
                    </div>
          );
};

export default App;
