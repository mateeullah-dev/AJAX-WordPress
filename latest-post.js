

document.addEventListener('DOMContentLoaded', function () {

    var btn = document.getElementById('load-posts-btn');
    var loader = document.getElementById('loader');
    var results = document.getElementById('results');

    if (btn) {
        btn.addEventListener('click', function () {

            loader.style.display = 'block';
            loader.style.paddingTop = '10px';

            var xhr = new XMLHttpRequest();
            // xhr.open('GET', latestPostObj.ajaxurl + '?action=load_latest_posts&nonce=' + latestPostObj.nonce, true);
            // xhr.send();
            xhr.open('POST', latestPostObj.ajaxurl, true);
            xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
            xhr.send(
                'action=load_latest_posts' +
                '&nonce=' + latestPostObj.nonce +
                '&count=5'
            );
            xhr.onerror = function () {
                loader.style.display = 'none';
                results.innerHTML = 'Network error. Please try again.';
            };

            xhr.onreadystatechange = function () {
                if (xhr.readyState === 4) {
                    loader.style.display = 'none';
                    if (xhr.status === 500) {
                        results.innerHTML = 'Server Down';
                        return;
                    }
                    if (xhr.status === 404) {
                        results.innerHTML = 'Not Found';
                        return;
                    }
                    if (xhr.status !== 200) {
                        results.innerHTML = 'Unexpected error';
                        return;
                    }

                    try {
                        let response = JSON.parse(xhr.responseText);
                        if (response.success) {
                            console.log(response)
                            var html = '<ul style="list-style:none; padding:0;">';
                            response.data.forEach(function (post) {

                                html += '<li style="display:flex; margin-bottom:15px; border-bottom:1px solid #ccc; padding-bottom:10px;">';

                                if (post.image) {
                                    html += '<div style= margin-right:15px;">';
                                    html += '<img src="' + post.image + '" style="width:100px; height:auto;">';
                                    html += '</div>';
                                }
                                html += '<div ">';
                                if (post.link && post.title) {
                                    html += '<a href="' + post.link + '" style="font-weight:bold;margin-bottom:5px; text-decoration:none; color:#000;">' + post.title + '</a>';
                                }
                                if (post.excerpt) {
                                    html += '<p style="margin:0; color:#555;">' + post.excerpt + '</p>';
                                }
                                if (post.date) {
                                    html += '<i style="color:#888; display:block; margin-bottom:5px;">' + post.date + '</i>';
                                }
                                html += '</div>';
                                html += '</li>';


                            });
                            html += '</ul>';
                            results.innerHTML = html;
                        } else {
                            results.innerHTML = response.data;
                            return;
                        }
                    } catch (err) {
                        results.innerHTML = "Something went wrong"
                    }
                }
            }
        });
    }

});


