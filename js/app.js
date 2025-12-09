document.addEventListener('DOMContentLoaded', () => {
    const contentArea = document.getElementById('content-area');
    const navItems = document.querySelectorAll('.nav-item');
    const currentSectionName = document.getElementById('current-section-name');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            const section = item.dataset.section;
            renderSection(section);
            currentSectionName.textContent = item.textContent.trim().split(' ')[0];
        });
    });

    try {
        renderSection('overview');
    } catch (e) {
        console.error('Initial render failed:', e);
        contentArea.innerHTML = `<div style="padding: 2rem; color: red;">
            <h3>오류가 발생했습니다.</h3>
            <p>${e.message}</p>
            <p>데이터를 불러오는 중 문제가 발생했습니다. 페이지를 새로고침 해보세요.</p>
        </div>`;
    }

    function renderSection(section) {
        contentArea.innerHTML = '';
        contentArea.scrollTop = 0;
        const data = window.cmmData[section];
        if (!data) return;

        const container = document.createElement('div');
        container.className = 'section-container';

        const header = document.createElement('div');
        header.className = 'hero-header';
        header.innerHTML = `<h2>${data.title}</h2>${data.description ? `<p>${data.description}</p>` : ''}`;
        container.appendChild(header);

        if (section === 'overview') renderOverview(container, data);
        else if (section === 'modules') renderModules(container, data);
        else if (section === 'data') renderData(container, data);
        else if (section === 'guide') renderGuide(container, data);
        else if (section === 'trendReports') renderTrendReports(container);

        contentArea.appendChild(container);
    }

    function renderOverview(container, data) {
        // Data Comparison Section
        if (data.dataComparison) {
            const comparisonSection = document.createElement('div');
            comparisonSection.style.cssText = 'margin-bottom: 4rem; background: linear-gradient(135deg, #F0FDF4 0%, #FFFFFF 100%); padding: 3rem; border-radius: 20px; border: 2px solid #A7F3D0;';

            const comparisonTitle = document.createElement('h3');
            comparisonTitle.textContent = data.dataComparison.title;
            comparisonTitle.style.cssText = 'font-size: 2rem; margin-bottom: 0.5rem; color: var(--accent-color); font-weight: 800; text-align: center;';
            comparisonSection.appendChild(comparisonTitle);

            const comparisonSubtitle = document.createElement('p');
            comparisonSubtitle.textContent = data.dataComparison.subtitle;
            comparisonSubtitle.style.cssText = 'font-size: 1.2rem; color: var(--text-secondary); text-align: center; margin-bottom: 2.5rem;';
            comparisonSection.appendChild(comparisonSubtitle);

            const comparisonGrid = document.createElement('div');
            comparisonGrid.style.cssText = 'display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2.5rem;';

            const traditionalCard = document.createElement('div');
            traditionalCard.style.cssText = 'background: white; padding: 2rem; border-radius: 16px; border: 2px solid #E5E7EB; word-break: keep-all; overflow-wrap: break-word;';
            let traditionalHtml = `<h4 style="font-size: 1.3rem; margin-bottom: 1.5rem; color: #6B7280; font-weight: 700;">${data.dataComparison.traditional.title}</h4>`;
            traditionalHtml += '<ul style="list-style: none; padding: 0; margin-bottom: 1.5rem;">';
            data.dataComparison.traditional.items.forEach(item => {
                traditionalHtml += `<li style="margin-bottom: 1rem; padding-left: 1.5rem; position: relative; word-break: keep-all; overflow-wrap: break-word; line-height: 1.8;"><span style="position: absolute; left: 0; color: #9CA3AF;">▪</span><strong style="color: #374151;">${item.label}:</strong> <span style="color: #6B7280;">${item.desc}</span></li>`;
            });
            traditionalHtml += '</ul>';
            traditionalHtml += `<p style="background: #FEE2E2; padding: 1rem; border-radius: 8px; color: #991B1B; font-weight: 600; font-size: 0.9rem; word-break: keep-all; overflow-wrap: break-word; line-height: 1.7;">${data.dataComparison.traditional.limitation}</p>`;
            traditionalCard.innerHTML = traditionalHtml;
            comparisonGrid.appendChild(traditionalCard);

            const cmmCard = document.createElement('div');
            cmmCard.style.cssText = 'background: linear-gradient(135deg, #ECFDF5 0%, #FFFFFF 100%); padding: 2rem; border-radius: 16px; border: 2px solid var(--accent-color); box-shadow: 0 4px 12px rgba(5, 150, 105, 0.15); word-break: keep-all; overflow-wrap: break-word;';
            let cmmHtml = `<h4 style="font-size: 1.3rem; margin-bottom: 1.5rem; color: var(--accent-color); font-weight: 700;">${data.dataComparison.cmm.title}</h4>`;
            cmmHtml += '<ul style="list-style: none; padding: 0; margin-bottom: 1.5rem;">';
            data.dataComparison.cmm.items.forEach(item => {
                cmmHtml += `<li style="margin-bottom: 1rem; padding-left: 2rem; position: relative; word-break: keep-all; overflow-wrap: break-word; line-height: 1.8;"><span style="position: absolute; left: 0; font-size: 1.2rem;">${item.icon}</span><strong style="color: var(--text-primary);">${item.label}:</strong> <span style="color: var(--text-secondary);">${item.desc}</span></li>`;
            });
            cmmHtml += '</ul>';
            cmmHtml += `<p style="background: #D1FAE5; padding: 1rem; border-radius: 8px; color: #065F46; font-weight: 600; font-size: 0.9rem; word-break: keep-all; overflow-wrap: break-word; line-height: 1.7;">${data.dataComparison.cmm.advantage}</p>`;
            cmmCard.innerHTML = cmmHtml;
            comparisonGrid.appendChild(cmmCard);

            comparisonSection.appendChild(comparisonGrid);

            const uniqueTitle = document.createElement('h4');
            uniqueTitle.textContent = 'CMM만의 차별화된 가치';
            uniqueTitle.style.cssText = 'font-size: 1.4rem; margin-bottom: 1.5rem; color: var(--text-primary); font-weight: 700; text-align: center;';
            comparisonSection.appendChild(uniqueTitle);

            const uniqueGrid = document.createElement('div');
            uniqueGrid.style.cssText = 'display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem;';
            data.dataComparison.uniqueValue.forEach(value => {
                const valueCard = document.createElement('div');
                valueCard.style.cssText = 'background: white; padding: 1.5rem; border-radius: 12px; text-align: center; border: 1px solid #D1FAE5;';
                valueCard.innerHTML = `<div style="font-size: 2.5rem; margin-bottom: 0.75rem;">${value.icon}</div><h5 style="font-size: 1rem; margin-bottom: 0.5rem; color: var(--accent-color); font-weight: 700;">${value.title}</h5><p style="font-size: 0.85rem; color: var(--text-secondary);">${value.desc}</p>`;
                uniqueGrid.appendChild(valueCard);
            });
            comparisonSection.appendChild(uniqueGrid);

            container.appendChild(comparisonSection);
        }

        // Key Benefits Section (Tone down & Compact)
        if (data.keyBenefits && data.keyBenefits.length > 0) {
            const benefitsTitle = document.createElement('h3');
            benefitsTitle.textContent = 'CMM을 사용해야 하는 이유';
            benefitsTitle.style.cssText = 'font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary); font-weight: 700;';
            container.appendChild(benefitsTitle);

            const benefitsGrid = document.createElement('div');
            benefitsGrid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 3rem;';

            data.keyBenefits.forEach(benefit => {
                const card = document.createElement('div');
                // Toned down style: Light gray background, subtle border, smaller padding
                card.style.cssText = 'text-align: center; background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 12px; padding: 1.5rem; transition: all 0.2s;';
                card.innerHTML = `
                    <div style="font-size: 2rem; margin-bottom: 0.75rem;">${benefit.icon}</div>
                    <h4 style="font-size: 1rem; margin-bottom: 0.5rem; color: var(--text-primary); font-weight: 700;">${benefit.title}</h4>
                    <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; word-break: keep-all;">${benefit.desc}</p>
                `;
                benefitsGrid.appendChild(card);
            });
            container.appendChild(benefitsGrid);
        }

        // Features Section (Compact)
        if (data.features && data.features.length > 0) {
            const featuresTitle = document.createElement('h3');
            featuresTitle.textContent = 'CMM 주요 기능';
            featuresTitle.style.cssText = 'font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary); font-weight: 700;';
            container.appendChild(featuresTitle);

            const featuresGrid = document.createElement('div');
            featuresGrid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 3rem;';

            data.features.forEach(feature => {
                const card = document.createElement('div');
                card.className = 'card'; // Keep basic card hover effects but override layout
                card.style.cssText = 'text-align: center; padding: 1.5rem; border-radius: 12px; background: white; border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);';
                card.innerHTML = `
                    <div style="font-size: 2rem; margin-bottom: 0.75rem;">${feature.icon}</div>
                    <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--text-primary); font-weight: 600;">${feature.title}</h4>
                    <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; word-break: keep-all;">${feature.desc}</p>
                `;
                featuresGrid.appendChild(card);
            });
            container.appendChild(featuresGrid);
        }

        if (data.processSteps && data.processSteps.length > 0) {
            const processTitle = document.createElement('h3');
            processTitle.textContent = 'CMM 사용 프로세스';
            processTitle.style.cssText = 'font-size: 1.75rem; margin-bottom: 1.5rem; color: var(--text-primary); font-weight: 700;';
            container.appendChild(processTitle);

            const processContainer = document.createElement('div');
            processContainer.style.cssText = 'display: flex; gap: 1rem; margin-bottom: 4rem; flex-wrap: wrap;';

            data.processSteps.forEach((process, index) => {
                const stepCard = document.createElement('div');
                stepCard.style.cssText = 'flex: 1; min-width: 200px; background: white; padding: 2rem; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: var(--shadow-sm); text-align: center;';
                stepCard.innerHTML = `<div style="width: 48px; height: 48px; background: linear-gradient(135deg, var(--accent-color), var(--accent-hover)); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.5rem; margin: 0 auto 1rem;">${process.step}</div><h4 style="font-size: 1.3rem; margin-bottom: 0.5rem; color: var(--text-primary); font-weight: 700;">${process.title}</h4><p style="font-size: 0.9rem; color: var(--text-secondary);">${process.desc}</p>`;
                processContainer.appendChild(stepCard);

                if (index < data.processSteps.length - 1) {
                    const arrow = document.createElement('div');
                    arrow.style.cssText = 'display: flex; align-items: center; font-size: 2rem; color: var(--accent-color);';
                    arrow.innerHTML = '→';
                    processContainer.appendChild(arrow);
                }
            });
            container.appendChild(processContainer);
        }

        const statsTitle = document.createElement('h3');
        statsTitle.textContent = 'CMM 데이터 규모';
        statsTitle.style.cssText = 'font-size: 1.75rem; margin-bottom: 1.5rem; color: var(--text-primary); font-weight: 700;';
        container.appendChild(statsTitle);

        const grid = document.createElement('div');
        grid.className = 'card-grid';

        data.stats.forEach(stat => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `<h3>${stat.value}</h3><p style="color: var(--text-primary); font-weight: 600; margin-bottom: 0.5rem;">${stat.label}</p><p style="font-size: 0.85rem;">${stat.desc}</p>`;
            grid.appendChild(card);
        });
        container.appendChild(grid);
    }

    function renderModules(container, data) {
        const grid = document.createElement('div');
        grid.className = 'card-grid';

        data.items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card module-card';
            card.onclick = () => renderModuleDetail(item.id);
            card.innerHTML = `<h3>${item.icon} ${item.title}</h3><p>${item.desc}</p><ul>${item.details.map(detail => `<li>${detail}</li>`).join('')}</ul><div class="card-footer"><span>자세히 보기 →</span></div>`;
            grid.appendChild(card);
        });
        container.appendChild(grid);
    }

    function renderModuleDetail(moduleId) {
        const module = window.cmmData.modules.items.find(m => m.id === moduleId);
        if (!module) return;

        contentArea.innerHTML = '';
        contentArea.scrollTop = 0;

        const container = document.createElement('div');
        container.className = 'section-container detail-view';

        const backBtn = document.createElement('button');
        backBtn.className = 'back-btn';
        backBtn.innerHTML = '← 목록으로 돌아가기';
        backBtn.onclick = () => document.querySelector('.nav-item[data-section="modules"]').click();
        container.appendChild(backBtn);

        const header = document.createElement('div');
        header.className = 'detail-header';
        header.innerHTML = `<h2>${module.icon} ${module.title}</h2><p>${module.detailView.description}</p>`;
        container.appendChild(header);

        if (module.detailView.subModules) {
            const subModulesContainer = document.createElement('div');
            subModulesContainer.className = 'sub-modules';

            module.detailView.subModules.forEach(sub => {
                const item = document.createElement('div');
                item.className = 'sub-module-item';
                item.style.cssText = 'margin-bottom: 3rem; background: white; padding: 2rem; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);';

                let imagesHtml = '';
                if (sub.images && sub.images.length > 0) {
                    imagesHtml = '<div class="image-grid" style="margin-top: 1.5rem;">';
                    sub.images.forEach(src => {
                        imagesHtml += `<img src="${src}" alt="${sub.title} 이미지" loading="lazy" onclick="window.open('${src}', '_blank')">`;
                    });
                    imagesHtml += '</div>';
                }

                item.innerHTML = `<h3 style="color: var(--accent-color); font-size: 1.4rem; margin-bottom: 1rem;">${sub.title}</h3><p style="margin-bottom: 1rem; line-height: 1.6; color: var(--text-secondary);">${sub.desc}</p>${imagesHtml}`;
                subModulesContainer.appendChild(item);
            });
            container.appendChild(subModulesContainer);
        }

        contentArea.appendChild(container);
    }

    function renderData(container, data) {
        const list = document.createElement('div');
        list.className = 'feature-list';
        list.style.display = 'block';

        data.sections.forEach(sec => {
            const item = document.createElement('div');
            item.className = 'feature-item';
            item.style.cssText = 'flex-direction: column; margin-bottom: 3rem; background: white; padding: 2rem; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);';

            let fieldsHtml = '<ul style="margin-top: 1rem; padding-left: 1.5rem; color: var(--text-secondary);">';
            sec.fields.forEach(field => {
                fieldsHtml += `<li style="margin-bottom: 0.5rem;">${field}</li>`;
            });
            fieldsHtml += '</ul>';

            let imagesHtml = '';
            if (sec.images && sec.images.length > 0) {
                imagesHtml = '<div class="image-grid" style="margin-top: 2rem;">';
                sec.images.forEach(src => {
                    imagesHtml += `<img src="${src}" alt="${sec.title} 이미지" loading="lazy" onclick="window.open('${src}', '_blank')">`;
                });
                imagesHtml += '</div>';
            }

            item.innerHTML = `<div class="feature-content" style="width: 100%"><h3 style="color: var(--text-primary); font-size: 1.5rem; margin-bottom: 1rem;">${sec.title}</h3><p style="margin-bottom: 1rem; line-height: 1.6;">${sec.desc}</p><div style="background: #F8FAFC; padding: 1.5rem; border-radius: 12px; border: 1px solid var(--border-color);"><h4 style="color: var(--accent-color); margin-bottom: 1rem;">집계 기준 및 항목</h4>${fieldsHtml}</div>${imagesHtml}</div>`;
            list.appendChild(item);
        });
        container.appendChild(list);
    }

    function renderGuide(container, data) {
        const guideContent = document.createElement('div');
        guideContent.className = 'guide-content';

        data.steps.forEach(step => {
            const div = document.createElement('div');
            div.style.marginBottom = '3rem';

            let imagesHtml = '';
            if (step.images && step.images.length > 0) {
                imagesHtml = '<div class="image-grid" style="margin-top: 1.5rem;">';
                step.images.forEach(src => {
                    imagesHtml += `<img src="${src}" alt="Guide Image" loading="lazy" onclick="window.open('${src}', '_blank')">`;
                });
                imagesHtml += '</div>';
            }

            div.innerHTML = `<h3 style="color: var(--text-primary);">${step.step}</h3><p>${step.desc}</p>${step.link ? `<a href="${step.link}" target="_blank" class="btn-primary" style="display: inline-block; text-decoration: none; margin-top: 0.5rem;">${step.linkLabel || '바로가기'}</a>` : ''}${imagesHtml}`;
            guideContent.appendChild(div);
        });

        const callout = document.createElement('div');
        callout.className = 'callout';
        callout.innerHTML = '<p><strong>💡 Tip:</strong> CMM 사용 목적을 구체적으로 기재하면 승인이 더 빨라질 수 있습니다.</p>';
        guideContent.appendChild(callout);

        container.appendChild(guideContent);
    }

    function renderTrendReports(container) {
        const reports = window.trendReportsData;
        if (!reports || reports.length === 0) {
            container.innerHTML = '<p style="padding: 2rem; text-align: center; color: var(--text-secondary);">등록된 트렌드 리포트가 없습니다.</p>';
            return;
        }

        const grid = document.createElement('div');
        grid.className = 'card-grid';

        reports.forEach(report => {
            const card = document.createElement('div');
            card.className = 'card report-card';
            card.style.cursor = 'pointer';
            card.onclick = () => renderReportDetail(report.id);

            const thumbUrl = report.images && report.images.length > 0 ? report.images[0] : '';

            card.innerHTML = `<div class="report-thumb" style="width: 100%; aspect-ratio: 16/9; overflow: hidden; border-radius: 12px; margin-bottom: 1rem; background: #F1F5F9; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border-color);">${thumbUrl ? `<img src="${thumbUrl}" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.9; transition: opacity 0.3s;" alt="${report.title}">` : '<span style="color: var(--text-secondary);">No Preview</span>'}</div><h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">${report.title}</h3><p style="font-size: 0.85rem; margin-bottom: 0.5rem;">${report.pageCount ? `${report.pageCount} Pages` : ''}</p><div class="card-footer" style="margin-top: auto; color: var(--accent-color); font-size: 0.85rem; font-weight: 500;">리포트 보기 →</div>`;

            card.addEventListener('mouseenter', () => {
                const img = card.querySelector('img');
                if (img) img.style.opacity = '1';
            });
            card.addEventListener('mouseleave', () => {
                const img = card.querySelector('img');
                if (img) img.style.opacity = '0.9';
            });

            grid.appendChild(card);
        });

        container.appendChild(grid);
    }

    function renderReportDetail(reportId) {
        const report = window.trendReportsData.find(r => r.id === reportId);
        if (!report) return;

        contentArea.innerHTML = '';
        contentArea.scrollTop = 0;

        const container = document.createElement('div');
        container.className = 'section-container detail-view';

        const backBtn = document.createElement('button');
        backBtn.className = 'back-btn';
        backBtn.innerHTML = '← 리포트 목록으로 돌아가기';
        backBtn.onclick = () => {
            const navItem = document.querySelector('.nav-item[data-section="trendReports"]');
            if (navItem) navItem.click();
        };
        container.appendChild(backBtn);

        const header = document.createElement('div');
        header.className = 'detail-header';
        header.innerHTML = `<h2>${report.title}</h2><p>${report.filename || ''}</p>`;
        container.appendChild(header);

        const imagesContainer = document.createElement('div');
        imagesContainer.className = 'image-grid';

        report.images.forEach(imgSrc => {
            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = `${report.title} page`;
            img.loading = 'lazy';
            img.onclick = () => window.open(imgSrc, '_blank');
            imagesContainer.appendChild(img);
        });

        container.appendChild(imagesContainer);
        contentArea.appendChild(container);
    }
});
