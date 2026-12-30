(() => {
  const jobId = (j) => `job-${Site.slug(`${j.company} ${j.role}`)}`;
  Site.view("experience", {
    render: (d) => `<ol class="jobs">${d.jobs.map((j) => `
      <li id="${jobId(j)}"${j.current ? ' class="current"' : ""}>
        <p class="dates">${Site.esc(j.dates)}</p>
        <div>
          <h3>${Site.esc(j.company)}</h3>
          <p class="role">${Site.esc(j.role)}</p>
          ${Site.list(j.points)}
          ${Site.tags(j.tags)}
        </div>
      </li>`).join("")}</ol>`,
    index: (d) => d.jobs.map((j) => ({ label: j.company, meta: "Experience", words: j.role, tags: j.tags, target: jobId(j) })),
  });
})();
