import React, { useState } from "react";

const Header = (props) => {
  const [text, settext] = useState("");
  const HandleClick = (e) => {
    e.preventDefault();
    props.onSearch(text)
    settext("");
  };
  return (
    <div className="header h-1/3 w-full flex flex-col gap-3 items-center justify-center">
      <form
        onSubmit={(e) => {
          HandleClick(e);
        }}
        className="w-1/2 flex items-center justify-center"
      >
        <input
          onChange={(e) => {
            settext(e.target.value);
          }}
          className="w-1/2 bg-amber-900 px-3 py-2 rounded-xl outline-none"
          type="text"
          placeholder="Search city..."
          name=""
          id=""
          value={text}
        />
      </form>
      <h1 className="text-3xl">{props.city}</h1>
      <div>
        <span className="text-xl mr-5">Lon: {props.lon}</span>{" "}
        <span className="text-xl">Lat: {props.lat}</span>
      </div>
    </div>
  );
};

export default Header;
