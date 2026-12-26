import { img, url } from "../config/site";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Banner } from "../components/Banner";
import articles from "../content/articles.json";
export function Blog({ id }) {
  if (!id)
    return (
      <section className="wrap block">
        <div className="label">CWD Blog</div>
        <h2>Engineering insights</h2>
        <div className="grid">
          {articles.map(({ slug: k, title: t, pic: p }) => (
            <Card key={k} title={t} pic={img(p)} to={url("blog/" + k)} />
          ))}
        </div>
      </section>
    );
  const {
    title,
    pic,
    body,
    project: slug,
  } = articles.find((a) => a.slug === id);
  return (
    <>
      <Banner title={title} pic={pic} tag="Engineering insights" />
      <article className="wrap block prose">
        {body.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <Button to={url("projects/" + slug)}>Related project</Button>
      </article>
    </>
  );
}
