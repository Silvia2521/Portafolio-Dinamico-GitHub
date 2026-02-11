const usuario = 'Silvia2521';

// obtener datos del perfil
function cargarPerfil(){
  fetch('https://api.github.com/users/' + usuario)
    .then(res => res.json())
    .then(data => {
      let html = '<img src="' + data.avatar_url + '" class="rounded-circle mb-3" width="139" height="140">';
      html += '<h4>' + data.name + '</h4>';
      
      if(data.bio){
        html += '<p class="text-secondary">' + data.bio + '</p>';
      }
      
      html += '<p><small>' + data.location + '</small></p>';
      
      html += '<div class="row mt-3">';
      html += '<div class="col-4"><strong>' + data.public_repos + '</strong><br><small>Repos</small></div>';
      html += '<div class="col-4"><strong>' + data.followers + '</strong><br><small>Seguidores</small></div>';
      html += '<div class="col-4"><strong>' + data.following + '</strong><br><small>Siguiendo</small></div>';
      html += '</div>';
      
      html += '<a href="' + data.html_url + '" target="_blank" class="btn btn-dark mt-3 w-100">Ver GitHub</a>';
      
      document.getElementById('perfil').innerHTML = html;
    })
    .catch(err => {
      console.log(err);
      document.getElementById('perfil').innerHTML = '<p class="text-danger">Error al cargar</p>';
    });
}

// cargar repos
function cargarRepos(){
  const url = 'https://api.github.com/users/' + usuario + '/repos?sort=updated&per_page=6&type=owner&direction=desc';
  
  fetch(url)
    .then(response => response.json())
    .then(repos => {
      let contenido = '';
      
      for(let i = 0; i < repos.length; i++){
        let r = repos[i];
        
        contenido += '<div class="border-bottom pb-3 mb-3">';
        contenido += '<h6><a href="' + r.html_url + '" target="_blank">' + r.name + '</a></h6>';
        
        if(r.description){
          contenido += '<p class="text-muted small mb-2">' + r.description + '</p>';
        }
        
        contenido += '<small class="text-secondary">';
        if(r.language) contenido += r.language + ' | ';
        contenido += 'Stars: ' + r.stargazers_count + ' | ';
        contenido += 'Forks: ' + r.forks_count;
        contenido += '</small>';
        contenido += '</div>';
      }
      
      document.getElementById('repos').innerHTML = contenido;
    })
    .catch(error => {
      console.log('error:', error);
      document.getElementById('repos').innerHTML = '<p>No se pudieron cargar los repositorios</p>';
    });
}

// seguidores
async function cargarSeguidores(){
  try {
    const res = await fetch('https://api.github.com/users/' + usuario + '/followers?per_page=5');
    const seguidores = await res.json();
    
    let html = '';
    
    seguidores.forEach(function(s){
      html += '<a href="' + s.html_url + '" target="_blank" class="me-2">';
      html += '<img src="' + s.avatar_url + '" width="45" height="45" class="rounded-circle" title="' + s.login + '">';
      html += '</a>';
    });
    
    document.getElementById('seguidores').innerHTML = html;
  } catch(e) {
    console.error(e);
    document.getElementById('seguidores').innerHTML = '<p class="text-muted small">Sin seguidores</p>';
  }
}

// iniciar
window.onload = function(){
  cargarPerfil();
  cargarRepos();
  cargarSeguidores();
};

// KDJHWHEF