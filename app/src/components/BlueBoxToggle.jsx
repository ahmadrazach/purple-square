import React, { useEffect, useState } from "react";

function BlueBoxToggle({
  name,
  hashtag,
  selectednfts,
  setselectednfts,
  single,
  selectORnot,
}) {
  const [selectedone, setselectedone] = useState(false);


  useEffect(() => {
    if(selectORnot===true){
        setselectedone(true)
        setselectednfts((prevSelectedNfts) => [...prevSelectedNfts, single]);
    }
    else{
        setselectednfts([])
        setselectedone(false)
    }
  }, [selectORnot]);

  const handleclick = () => {
    setselectedone(!selectedone);

    if (!selectedone) {
      setselectednfts([...selectednfts, single]);
    } else {
      //remain all previous just remove the selected one
      setselectednfts(selectednfts.filter((item) => item !== single));
    }
  };
  return (
    <div className="relative">
      <img
        onClick={() => handleclick()}
        className="absolute right-[-21px] top-[-21px]"
        src={`${selectedone ? "./checked.svg" : "./unchecked.svg"}`}
        alt=""
        srcset=""
      />
      <div className="w-[120px] h-[120px] object-contain rounded-[10px] bg-primary"></div>
      <p className="text-[#02071A] font-[600] text-[14px]">{name}</p>
      <p className="text-[#02071A] font-[600] text-[14px]">{hashtag}</p>
    </div>
  );
}

export default BlueBoxToggle;
