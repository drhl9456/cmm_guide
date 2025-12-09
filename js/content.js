window.cmmData = {
    overview: {
        title: "CMM (Customer Mind Mining)",
        description: "우리는 고객을 더 잘 이해하고 싶어합니다. 하지만 사내 데이터만으로는 고객이 어떤 검색을 하고, 어떤 제품을 고민하여, 어떤 이유로 구매를 결정했는지까지 파악하기 어렵습니다.<br><br>CMM은 네이버의 방대한 검색/쇼핑 데이터를 기반으로, 상품기획, 영업, 마케팅 등 다양한 목적의 분석을 손쉽게 하실 수 있도록 개발한 전용 분석 공간입니다.",
        dataComparison: {
            title: "CMM 원천 데이터",
            subtitle: "기존 데이터와 무엇이 다른가?",
            traditional: {
                title: "기존 데이터 (사내 데이터)",
                items: [
                    { label: "구매 이력", desc: "실제 구매한 제품 정보" },
                    { label: "고객 정보", desc: "나이, 성별, 지역 등 기본 정보" },
                    { label: "제한적 행동 데이터", desc: "자사 채널 내 행동만 추적 가능" }
                ],
                limitation: "❌ 구매 전 고객의 검색 행동, 관심사, 경쟁사 탐색 등을 알 수 없음"
            },
            cmm: {
                title: "CMM 데이터 (네이버 검색/쇼핑 데이터)",
                items: [
                    { label: "검색 키워드", desc: "고객이 실제로 검색한 모든 키워드", icon: "🔍" },
                    { label: "검색 빈도", desc: "언제, 얼마나 자주 검색했는지", icon: "📊" },
                    { label: "쇼핑 탐색", desc: "어떤 카테고리, 어떤 브랜드를 클릭했는지", icon: "🛒" },
                    { label: "관심사 분석", desc: "검색 패턴으로 파악한 고객의 관심 분야", icon: "💡" },
                    { label: "구매 의도", desc: "쇼핑 행동으로 분석한 구매 가능성", icon: "🎯" },
                    { label: "경쟁사 비교", desc: "자사 vs 경쟁사 검색량 비교", icon: "⚖️" }
                ],
                advantage: "✅ 구매 전 고객의 모든 여정을 추적하여 의사결정 과정 이해 가능"
            },
            uniqueValue: [
                { icon: "🌐", title: "대한민국 최대 검색 플랫폼", desc: "네이버 검색 데이터 기반" },
                { icon: "🛍️", title: "실제 쇼핑 행동 데이터", desc: "네이버 쇼핑 클릭/구매 데이터" },
                { icon: "👤", title: "익명화된 개인 단위 추적", desc: "700만+ User ID 기반 분석" },
                { icon: "⏱️", title: "준실시간 데이터", desc: "최신 트렌드 즉시 파악" }
            ]
        },
        keyBenefits: [
            { icon: "🎯", title: "실시간 고객 인사이트", desc: "네이버 검색/쇼핑 데이터로 고객의 실제 행동 패턴 파악" },
            { icon: "⚡", title: "빠른 분석", desc: "별도의 시장조사 없이 즉시 데이터 분석 가능" },
            { icon: "📊", title: "다양한 분석 모듈", desc: "토픽, 키워드, 사용자 그룹, 트렌드 등 4가지 분석 도구 제공" },
            { icon: "🔒", title: "안전한 환경", desc: "보안 승인 절차를 거친 전용 분석 공간" }
        ],
        features: [
            { title: "토픽 분석", desc: "관심 키워드 묶음을 '토픽'으로 구축하여 다각도 분석", icon: "🔍" },
            { title: "키워드 분석", desc: "개별 키워드의 검색량, 연관어, 쇼핑 카테고리 분석", icon: "🔑" },
            { title: "사용자 그룹 분석", desc: "특정 행동 기준 고객 그룹의 프로파일 및 여정 추적", icon: "👥" },
            { title: "트렌드 분석", desc: "관심사/구매의도 트렌드 및 급상승 검색어 분석", icon: "📈" }
        ],
        processSteps: [
            { step: "1", title: "예약", desc: "Bookings로 분석 환경 예약" },
            { step: "2", title: "품의", desc: "EP 보안서약서 작성" },
            { step: "3", title: "접속", desc: "VPN Agent 설치 및 연결" },
            { step: "4", title: "분석", desc: "CMM 대시보드에서 데이터 분석" }
        ],
        stats: [
            { label: "User ID", value: "700만+", desc: "동일 나이/성별/위치인 네이버 유저 5명을 한 그룹으로 묶어 하나의 ID 부여" },
            { label: "Unique Keywords", value: "11만+", desc: "하루에 수집되는 유니크 키워드" },
            { label: "Shopping Categories", value: "2,732종", desc: "다양한 쇼핑 카테고리 데이터" },
            { label: "Data Points", value: "Search & Shop", desc: "검색 횟수, 탐색 채널, 구매 이력 등" }
        ]
    },
    modules: {
        title: "분석 모듈 소개",
        items: [
            {
                id: "topic-analysis",
                title: "토픽 분석 모듈",
                icon: "🔍",
                desc: "분석할 주제에 대한 검색 키워드를 모아 사전에 '토픽'으로 구축하고, 네이버 빅데이터를 토픽별 다양한 각도에서 분석할 수 있습니다. (예: 'lg 청소기'와 '엘지 청소기'를 묶어 'LG 청소기' 토픽 구축)",
                details: ["검색 관심도", "검색클릭영역 관심도", "연관키워드", "고객 관여레벨"],
                detailView: {
                    description: "CMM 토픽 분석 모듈 활용 예시: 중국 가전 브랜드의 국내 침투 현황과 고객반응 분석. 다음은 실제 분석 단계별 화면입니다.",
                    subModules: [
                        {
                            title: "1. 검색 관심도 (제품군별 비교)",
                            desc: "중국 브랜드 가전에 대한 제품군별 고객 검색량을 탐색합니다. 로보락 제품 영향으로 로봇청소기 제품군 고객 관심이 압도적으로 높습니다.",
                            images: ["images/topic_module/image1.png"]
                        },
                        {
                            title: "2. 검색 관심도 (로봇청소기 제외)",
                            desc: "로봇청소기를 제외하면 다른 제품들의 고객 관심량 관찰이 가능합니다. 24년 11월 로보락 세탁/건조기(올인원) 제품의 관심 증가가 확인됩니다.",
                            images: ["images/topic_module/image2.png"]
                        },
                        {
                            title: "3. 검색 관심도 (브랜드 비교)",
                            desc: "세탁/건조기 제품에 대해 브랜드간(LG vs SS vs 로보락) 비교입니다. 로보락의 검색 고객수 측면에서 의미있는 증가가 확인됩니다.",
                            images: ["images/topic_module/image3.png"]
                        },
                        {
                            title: "4. 연관 키워드 분석",
                            desc: "세탁건조기를 검색하는 고객이 주로 사용한 연관 검색어를 살펴봅니다. 로보락 제품이 높은 순위로 등장하는 것을 확인할 수 있습니다.",
                            images: ["images/topic_module/image4.png"]
                        },
                        {
                            title: "5. 검색클릭영역 관심도",
                            desc: "중국브랜드 세탁/건조기를 검색한 고객이 소비한 컨텐츠 정보입니다. 자사 대비 '광고'와 '뉴스' 비중이 높습니다.",
                            images: ["images/topic_module/image5.png"]
                        },
                        {
                            title: "6. 테마 상세보기 (고객 프로파일)",
                            desc: "중국 세탁/건조기 검색 고객의 연령/성별 정보입니다. 30대 남성 고객 비중이 높은 것을 확인할 수 있습니다.",
                            images: ["images/topic_module/image6.png"]
                        },
                        {
                            title: "7. 급상승 테마 분석",
                            desc: "급상승 테마 분석 모듈을 사용하면 위와 같은 트렌드 변화를 조금 더 쉽게 확인하실 수 있습니다.",
                            images: ["images/topic_module/image7.png"]
                        }
                    ]
                }
            },
            {
                id: "keyword-analysis",
                title: "키워드 분석 모듈",
                icon: "🔑",
                desc: "네이버 검색 키워드 '하나'를 여러 각도에서 분석할 수 있는 모듈입니다. 개별 키워드의 검색량, 성별/연령, 연관 키워드 등을 확인할 수 있습니다.",
                details: ["키워드 검색량 추이", "성별/연령별 분포", "키워드 X-ray (연관검색어/쇼핑카테고리)"],
                detailView: {
                    description: "CMM 키워드 분석 모듈 활용 예시: 최근 AI 기술 관련 관심과 AI 가전과의 관계 분석. '키워드 X-Ray'를 활용하여 고객들이 주로 검색하는 AI 관련 키워드를 탐색했습니다.",
                    subModules: [
                        {
                            title: "1. 키워드 X-Ray (연관 키워드 탐색)",
                            desc: "특정 키워드(예: AI)를 검색한 고객들이 연관하여 검색한 키워드를 시점별, 순위별로 집계하여 보여줍니다. 고객의 관심사가 어떻게 확장되는지 파악할 수 있습니다.",
                            images: ["images/keyword_module/image1.png"]
                        },
                        {
                            title: "2. 검색 관심도 (AI 테마)",
                            desc: "탐색한 키워드 정보를 활용하여 'AI' 테마를 설계하고, 토픽 분석 모듈의 검색 관심도 차트를 통해 고객 관심 정도를 탐색했습니다.",
                            images: ["images/keyword_module/image2.png"]
                        },
                        {
                            title: "3. 검색 관심도 (AI 가전)",
                            desc: "'AI가전' 토픽도 동일한 방법으로 설계하고, 설계한 키워드 기반으로 집계하여 검색량 추이를 살펴보았습니다.",
                            images: ["images/keyword_module/image3.png"]
                        }
                    ]
                }
            },
            {
                id: "user-group-analysis",
                title: "사용자 그룹 분석 모듈",
                icon: "👥",
                desc: "분석 목적에 맞게 특정 기준(예: 2025년 LGgram 구매 고객)으로 추출한 '사용자 그룹'의 프로파일을 다각도로 분석하고, 온라인 여정을 확인합니다.",
                details: ["프로파일 레이더 (관심사/테마)", "온라인 여정 트래커 (구매 전후 행동)"],
                detailView: {
                    description: "CMM 사용자 그룹 분석 모듈 활용 예시: 'AI 관련 키워드'를 검색한 고객을 사용자 그룹으로 지정하여, 이들의 관심사와 구매 의도를 심층 분석했습니다.",
                    subModules: [
                        {
                            title: "1. 그룹 프로파일링 (관심사/구매의도 비교)",
                            desc: "AI 관심 고객(타겟)과 네이버 전체 사용자의 평균적인 관심사/구매의도를 비교 분석합니다. 타겟 고객이 어떤 분야에 더 높은 관심을 보이는지 파악할 수 있습니다.",
                            images: ["images/user_group_module/image1.png"]
                        },
                        {
                            title: "2. 타겟 고객의 가전제품 검색 성향",
                            desc: "사용자 그룹(AI 관심 고객)과 토픽(관심 분야)을 조합하여, AI 관심 고객이 주로 검색하는 가전제품 종류를 분석했습니다.",
                            images: ["images/user_group_module/image2.png"]
                        },
                        {
                            title: "3. 타겟 고객의 브랜드 선호도",
                            desc: "사용자 그룹(AI 관심 고객)과 네이버 샵 방문 브랜드 정보를 조합하여, AI 관심 고객이 제품별로 어떤 브랜드를 주로 탐색하는지 분석했습니다.",
                            images: ["images/user_group_module/image3.png"]
                        }
                    ]
                }
            },
            {
                id: "trend-analysis",
                title: "트렌드 분석 모듈",
                icon: "📈",
                desc: "사용자의 관심사와 상품 구매의도를 분류체계로 만들어 트렌드를 세분화하여 분석합니다. 네이버 급상승 검색어 로직을 활용하여 급격한 관심을 받은 키워드를 발견할 수 있습니다.",
                details: ["관심사 트렌드", "구매의도 트렌드", "네이버 급상승 검색어"],
                detailView: {
                    description: "CMM 트렌드 분석 모듈 활용 예시: 지난 2년간 자사 및 경쟁사가 급상승 검색어 순위에 등장한 이력과 이유를 분석했습니다. (분석 결과: 자사 2회, 경쟁사 2회 등장)",
                    subModules: [
                        {
                            title: "1. 네이버 급상승 검색어 분석",
                            desc: "네이버 급상승 검색어 로직을 활용하여 특정 기간 동안 자사 및 경쟁사 관련 키워드가 급상승 검색어에 등장한 이력을 추적하고, 등장 배경과 이유를 분석합니다. 대한민국의 전반적인 여론과 트렌드를 파악할 수 있습니다.",
                            images: ["images/trend_module/image1.png"]
                        }
                    ]
                }
            }
        ]
    },
    data: {
        title: "데이터 소개",
        sections: [
            {
                title: "1. 검색 클릭 데이터 (Search Click)",
                desc: "네이버 사용자들이 어떤 키워드를 검색하고 어떤 영역을 클릭했는지 보여주는 데이터입니다. (하루 100명 이상의 사용자가 검색한 검색어 대상)",
                fields: [
                    "date (기준일자): 검색/클릭 일자",
                    "device (기기): 사용자가 검색에 사용한 기기 정보 (mobile/pc)",
                    "gender (성별): 사용자의 성별 (f/m)",
                    "age (연령대): 5세 단위 (-12/13-18/19-24/25-29/30-34/35-39/40-44/45-49/50-54/55-59/60-64/65-69/70-)",
                    "loc1 (지역 1): 주소지 기준 광역시/도",
                    "loc2 (지역 2): 주소지 기준 시/군/구",
                    "keyword (검색어): 네이버 통합검색 영역에서 사용자가 입력한 키워드 (소문자 변환, 공백 제거)",
                    "area (클릭 영역): 네이버 통합검색 결과에서 사용자가 클릭한 서비스 영역",
                    "count (클릭 사용자 수): 기준일, 기기, 성별, 연령대, 지역, 검색어, 클릭 영역별로 집계"
                ],
                images: [
                    "images/page_3_Image31.png",
                    "images/page_4_Image36.png"
                ]
            },
            {
                title: "2. 쇼핑 데이터 (Shopping)",
                desc: "네이버 쇼핑 서비스에서 클릭한 제품명, 브랜드, 카테고리, 클릭 횟수를 확인하실 수 있습니다. 네이버 가격비교, 네이버 스토어에서 클릭한 모든 행동 데이터가 구분 없이 하나의 '쇼핑 데이터셋'으로 유입됩니다.",
                fields: [
                    "date (기준일자): 검색/클릭 일자",
                    "device (기기): 사용자가 검색에 사용한 기기 정보 (mobile/pc)",
                    "gender (성별): 사용자의 성별 (f/m)",
                    "age (연령대): 5세 단위",
                    "loc1 (지역 1): 주소지 기준 광역시/도",
                    "loc2 (지역 2): 주소지 기준 시/군/구",
                    "keyword (유입키워드): 사용자가 상품 클릭을 하기 전에 검색한 키워드",
                    "cat (상품카테고리): 사용자가 클릭한 상품의 대/중/소/세 카테고리",
                    "count (방문자 수): 기준일자, 기기, 성별, 연령대, 지역, 상품 카테고리, 검색어별로 집계",
                    "brand (브랜드명): 사용자가 클릭한 상품의 추정 브랜드명",
                    "item (상품명): 사용자가 클릭한 상품의 추정 상품명"
                ],
                images: [
                    "images/page_5_Image40.png"
                ]
            }
        ]
    },
    guide: {
        title: "CMM 접속 가이드",
        description: "CMM 분석 환경에 접속하기 위한 단계별 가이드입니다. 순서대로 진행해주세요.",
        steps: [
            {
                step: "1. 일정 예약 (Bookings)",
                desc: "분석 환경 독점 사용을 위해 예약이 필요합니다. 원하는 시점의 서버를 클릭하여 예약해주세요.<br>※ 당일 예약 불가, 익일부터 예약 가능",
                link: "https://outlook.office.com/owa/calendar/CMM@lge.com/bookings/",
                linkLabel: "Bookings 예약하기",
                images: ["images/guide/image3.png", "images/guide/image4.png"]
            },
            {
                step: "2. EP 품의 (Security)",
                desc: "보안서약서 작성을 위한 절차입니다. 아래 경로에서 'Naver Cloud Platform 데이터 요청 및 권한 신청서'를 작성해주세요.<br><strong>경로:</strong> New EP > Work > Approval > 새문서 > Support Services<br><br><strong>※ Bookings로 예약 한 후 '서비스 이용 당일'에 해야 할 일</strong><br>Bookings 예약을 하시면 익일 00:00에 시스템 안내 메일이 발송됩니다. 해당 메일에서 접속 계정 정보를 확인하세요.",
                images: ["images/guide/image5.png", "images/guide/image6.png", "images/guide/image7.png"]
            },
            {
                step: "3. Agent 설치 (최초 1회)",
                desc: "분석 환경 접속을 위해 SSL VPN Agent 설치가 필요합니다. 설치 후 [서버 변경]을 클릭하여 접속 경로를 입력하세요.<br><strong>VPN 접속 경로:</strong> https://sslvpn-kr-vpc-01.ncloud.com",
                link: "https://guide.ncloud-docs.com/docs/sslvpn-download",
                linkLabel: "설치 가이드/다운로드",
                images: ["images/guide/image8.png", "images/guide/image9.png"]
            },
            {
                step: "4. VPN 접속 (Big IP)",
                desc: "Big IP Edge Client 실행 > [연결] > 이메일로 받은 ID/PW 입력 > [로그온] > [인증번호 받기] 화면에서 이메일 클릭",
                images: ["images/guide/image10.png", "images/guide/image11.png"]
            },
            {
                step: "5. OTP 인증 (Teams)",
                desc: "Teams의 'OTP' 채널에서 6자리 인증번호를 확인하여 입력하세요.<br>※ 모든 사용자가 동일 채널을 사용하므로 본인 요청 건인지 확인 필수",
                link: "https://teams.microsoft.com/l/channel/19%3A495ee62f7b744b55b71b7ef139642083%40thread.tacv2/%E2%98%86OTP?groupId=11cdb2a8-23af-4e44-9eda-df9fa8f9c743&tenantId=5069cde4-642a-45c0-8094-d0c2dec10be3",
                linkLabel: "Teams 채널 바로가기",
                images: ["images/guide/image12.png"]
            },
            {
                step: "6. 원격 데스크톱 연결",
                desc: "Windows 검색창에 '원격 데스크톱 연결' 실행 > 안내된 컴퓨터 주소 입력 > 연결<br>이메일 가이드 또는 매뉴얼을 참고하여 진행해주세요.",
                images: ["images/guide/image13.png", "images/guide/image14.png", "images/guide/image15.png"]
            },
            {
                step: "7. 데이터 반출 (분석 완료 후)",
                desc: "분석 결과물은 'Import/Export' 폴더에 저장한 후, 바탕화면의 'Export 신청' 아이콘을 클릭하여 반출 신청합니다. (반출 승인 후 메일로 수신 가능)",
                images: ["images/guide/image16.png"]
            }
        ]
    },
    trendReports: {
        title: "CMM 활용사례",
        description: "최신 트렌드 리포트를 확인하세요."
    }
};
