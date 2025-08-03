import React, { useEffect, useState } from "react";
import { dummyPostsData } from "../assets/assets";
import Loading from "../components/Loading";
import StoriesBar from "../components/StoriesBar";

const Feed = () => {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const fethFeeds = async () => {
    setFeeds(dummyPostsData);
    setLoading(false);
  };
  useEffect(() => {
    fethFeeds();
  }, []);

  return !loading ? (
    <div
      className="
  h-full overflow-y-scroll no-scrollbar py-10 xl:pr-5
  flex items-start justify-center xl:gap-8"
    >
      {/* Stories and postlist */}
      <div>
        <StoriesBar />
        <div className="p-4 space-y-6">List of Post</div>
      </div>

      {/* Right SideBar */}
      <div>
        <div>Sponsered</div>
        <div>recent messages</div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Feed;
