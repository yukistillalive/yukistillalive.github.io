import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { DetailView } from "../views/detailView.jsx";
import { BlogView } from "../views/blogView.jsx";
import { BlogPostView } from "../views/blogPostView.jsx";

// finds the entry for the current slug and fetches its markdown file
function useMarkdownEntry(entries, folder, fallbackPath) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const entry = entries.find((e) => e.slug === slug);

  useEffect(() => {
    if (!entry) {
      navigate(fallbackPath);
      return;
    }
    setLoading(true);
    setContent(null);
    setError(false);
    fetch(`/content/${folder}/${slug}.md`)
      .then((r) => {
        if (!r.ok) throw new Error("not found");
        return r.text();
      })
      .then((text) => { setContent(text); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, [slug, entry]);

  return { entry, content, loading, error, onBack: () => navigate(fallbackPath) };
}

const Detail = observer(function Detail({ model }) {
  const { entry, ...page } = useMarkdownEntry(model.projects, "projects", "/");
  return entry ? <DetailView project={entry} {...page} /> : null;
});

const Blog = observer(function Blog({ model }) {
  return <BlogView posts={model.blog} />;
});

const BlogPost = observer(function BlogPost({ model }) {
  const { entry, ...page } = useMarkdownEntry(model.blog, "blog", "/blog");
  return entry ? <BlogPostView post={entry} {...page} /> : null;
});

export { Detail, Blog, BlogPost };
