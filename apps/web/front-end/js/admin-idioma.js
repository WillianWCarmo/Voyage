// =============================================
// ADMIN — EXTENSÃO DO DICIONÁRIO DE IDIOMAS
// Roda APÓS idioma.js; usa Object.assign para
// adicionar as chaves do painel ao objeto
// `translations` já existente.
// =============================================

(function () {
    if (typeof translations === 'undefined') {
        console.warn('[admin-idioma] idioma.js não carregado antes.');
        return;
    }

    /* ---------- PT ---------- */
    Object.assign(translations.pt, {
        // Sidebar / navegação
        'admin_nav_dashboard': 'Dashboard',
        'admin_nav_noticias': 'Notícias',
        'admin_nav_parceiros': 'Parceiros',
        'admin_nav_regioes': 'Regiões',
        'admin_nav_sair': 'Sair',

        // Dashboard
        'admin_dashboard_titulo': 'Dashboard',
        'admin_dashboard_sub': 'Gerencie o conteúdo público do Voyage',
        'admin_stat_noticias': 'Notícias',
        'admin_stat_parceiros': 'Parceiros',
        'admin_stat_regioes': 'Regiões',

        // Botões
        'admin_btn_nova_noticia': 'Nova notícia',
        'admin_btn_novo_parceiro': 'Novo parceiro',
        'admin_btn_nova_regiao': 'Nova região',
        'admin_btn_cancelar': 'Cancelar',
        'admin_btn_salvar': 'Salvar',
        'admin_btn_excluir': 'Excluir',
        'admin_btn_editar': 'Editar',

        // Colunas de tabela
        'admin_col_titulo': 'Título',
        'admin_col_autor': 'Autor',
        'admin_col_publicado': 'Publicado',
        'admin_col_acoes': 'Ações',
        'admin_col_nome': 'Nome',
        'admin_col_descricao': 'Descrição',
        'admin_col_site': 'Site',

        // Estados vazios
        'admin_empty_noticias': 'Nenhuma notícia cadastrada',
        'admin_empty_parceiros': 'Nenhum parceiro cadastrado',
        'admin_empty_regioes': 'Nenhuma região cadastrada',

        // Modal (títulos gerados no JS)
        'admin_modal_nova_noticia': 'Nova notícia',
        'admin_modal_editar_noticia': 'Editar notícia',
        'admin_modal_novo_parceiro': 'Novo parceiro',
        'admin_modal_editar_parceiro': 'Editar parceiro',
        'admin_modal_nova_regiao': 'Nova região',
        'admin_modal_editar_regiao': 'Editar região',

        // Confirmações e toasts (para admin.js consumir com t('...'))
        'admin_confirm_excluir': 'Tem certeza que deseja excluir este item?',
        'admin_msg_sucesso_criar': 'Item criado com sucesso',
        'admin_msg_sucesso_editar': 'Item atualizado com sucesso',
        'admin_msg_sucesso_excluir': 'Item excluído com sucesso',
        'admin_msg_erro': 'Ocorreu um erro. Tente novamente.',

        // Acessibilidade
        'admin_acess_titulo': 'Acessibilidade',
        'admin_acess_filtros': 'Filtros de Daltonismo',
        'admin_acess_padrao': 'Modo Padrão',
        'admin_acess_protanopia': 'Protanopsia',
        'admin_acess_deuteranopia': 'Deuteranopia',
        'admin_acess_tritanopia': 'Tritanopia',
        'admin_acess_acromatopsia': 'Acromatopsia'
    });

    /* ---------- EN ---------- */
    Object.assign(translations.en, {
        'admin_nav_dashboard': 'Dashboard',
        'admin_nav_noticias': 'News',
        'admin_nav_parceiros': 'Partners',
        'admin_nav_regioes': 'Regions',
        'admin_nav_sair': 'Log out',

        'admin_dashboard_titulo': 'Dashboard',
        'admin_dashboard_sub': 'Manage Voyage public content',
        'admin_stat_noticias': 'News',
        'admin_stat_parceiros': 'Partners',
        'admin_stat_regioes': 'Regions',

        'admin_btn_nova_noticia': 'New article',
        'admin_btn_novo_parceiro': 'New partner',
        'admin_btn_nova_regiao': 'New region',
        'admin_btn_cancelar': 'Cancel',
        'admin_btn_salvar': 'Save',
        'admin_btn_excluir': 'Delete',
        'admin_btn_editar': 'Edit',

        'admin_col_titulo': 'Title',
        'admin_col_autor': 'Author',
        'admin_col_publicado': 'Published',
        'admin_col_acoes': 'Actions',
        'admin_col_nome': 'Name',
        'admin_col_descricao': 'Description',
        'admin_col_site': 'Website',

        'admin_empty_noticias': 'No articles yet',
        'admin_empty_parceiros': 'No partners yet',
        'admin_empty_regioes': 'No regions yet',

        'admin_modal_nova_noticia': 'New article',
        'admin_modal_editar_noticia': 'Edit article',
        'admin_modal_novo_parceiro': 'New partner',
        'admin_modal_editar_parceiro': 'Edit partner',
        'admin_modal_nova_regiao': 'New region',
        'admin_modal_editar_regiao': 'Edit region',

        'admin_confirm_excluir': 'Are you sure you want to delete this item?',
        'admin_msg_sucesso_criar': 'Item created successfully',
        'admin_msg_sucesso_editar': 'Item updated successfully',
        'admin_msg_sucesso_excluir': 'Item deleted successfully',
        'admin_msg_erro': 'Something went wrong. Please try again.',

        'admin_acess_titulo': 'Accessibility',
        'admin_acess_filtros': 'Color Blindness Filters',
        'admin_acess_padrao': 'Standard Mode',
        'admin_acess_protanopia': 'Protanopia',
        'admin_acess_deuteranopia': 'Deuteranopia',
        'admin_acess_tritanopia': 'Tritanopia',
        'admin_acess_acromatopsia': 'Achromatopsia'
    });

    /* ---------- ES ---------- */
    Object.assign(translations.es, {
        'admin_nav_dashboard': 'Panel',
        'admin_nav_noticias': 'Noticias',
        'admin_nav_parceiros': 'Socios',
        'admin_nav_regioes': 'Regiones',
        'admin_nav_sair': 'Salir',

        'admin_dashboard_titulo': 'Panel',
        'admin_dashboard_sub': 'Gestiona el contenido público de Voyage',
        'admin_stat_noticias': 'Noticias',
        'admin_stat_parceiros': 'Socios',
        'admin_stat_regioes': 'Regiones',

        'admin_btn_nova_noticia': 'Nueva noticia',
        'admin_btn_novo_parceiro': 'Nuevo socio',
        'admin_btn_nova_regiao': 'Nueva región',
        'admin_btn_cancelar': 'Cancelar',
        'admin_btn_salvar': 'Guardar',
        'admin_btn_excluir': 'Eliminar',
        'admin_btn_editar': 'Editar',

        'admin_col_titulo': 'Título',
        'admin_col_autor': 'Autor',
        'admin_col_publicado': 'Publicado',
        'admin_col_acoes': 'Acciones',
        'admin_col_nome': 'Nombre',
        'admin_col_descricao': 'Descripción',
        'admin_col_site': 'Sitio',

        'admin_empty_noticias': 'Aún no hay noticias',
        'admin_empty_parceiros': 'Aún no hay socios',
        'admin_empty_regioes': 'Aún no hay regiones',

        'admin_modal_nova_noticia': 'Nueva noticia',
        'admin_modal_editar_noticia': 'Editar noticia',
        'admin_modal_novo_parceiro': 'Nuevo socio',
        'admin_modal_editar_parceiro': 'Editar socio',
        'admin_modal_nova_regiao': 'Nueva región',
        'admin_modal_editar_regiao': 'Editar región',

        'admin_confirm_excluir': '¿Seguro que quieres eliminar este elemento?',
        'admin_msg_sucesso_criar': 'Elemento creado con éxito',
        'admin_msg_sucesso_editar': 'Elemento actualizado con éxito',
        'admin_msg_sucesso_excluir': 'Elemento eliminado con éxito',
        'admin_msg_erro': 'Ocurrió un error. Inténtalo de nuevo.',

        'admin_acess_titulo': 'Accesibilidad',
        'admin_acess_filtros': 'Filtros de Daltonismo',
        'admin_acess_padrao': 'Modo Estándar',
        'admin_acess_protanopia': 'Protanopia',
        'admin_acess_deuteranopia': 'Deuteranopia',
        'admin_acess_tritanopia': 'Tritanopia',
        'admin_acess_acromatopsia': 'Acromatopsia'
    });

    /* ---------- Helper global `t()` para admin.js ---------- */
    window.t = function (key, fallback) {
        const lang = localStorage.getItem('voyage-language') || 'pt';
        if (translations[lang] && translations[lang][key]) {
            return translations[lang][key];
        }
        if (fallback !== undefined) return fallback;
        return key;
    };

    // Reaplica traduções após extensão (idioma.js já rodou initLanguage)
    document.addEventListener('DOMContentLoaded', function () {
        const lang = localStorage.getItem('voyage-language') || 'pt';
        // Redesenha tudo com o dicionário já estendido
        if (typeof setLanguage === 'function') {
            setLanguage(lang);
        }
    });
})();