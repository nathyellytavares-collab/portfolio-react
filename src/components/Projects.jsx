function Projects() {
  const projetos = [
    {
      id: 1,
      nome: "Projeto 1",
      descricao: "Descrição do projeto"
    },
    {
      id: 2,
      nome: "Projeto 2",
      descricao: "Outro projeto"
    }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>

      {projetos.map((proj) => (
        <div key={proj.id}>
          <h3>{proj.nome}</h3>
          <p>{proj.descricao}</p>
        </div>
      ))}

    </section>
  );
}

export default Projects;
