'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">cf-bootcamp-javascript-backend-documentacion-comunicacion documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AppModule-54e43a4b71b2bcf2cf0050d93ae09ce08b59f7445eebd7da608d6967ad27c0140bfbee0ab966ae5051921b16437cf98dff97fb99c784c870335f96a7ee718d92"' : 'data-bs-target="#xs-controllers-links-module-AppModule-54e43a4b71b2bcf2cf0050d93ae09ce08b59f7445eebd7da608d6967ad27c0140bfbee0ab966ae5051921b16437cf98dff97fb99c784c870335f96a7ee718d92"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-54e43a4b71b2bcf2cf0050d93ae09ce08b59f7445eebd7da608d6967ad27c0140bfbee0ab966ae5051921b16437cf98dff97fb99c784c870335f96a7ee718d92"' :
                                            'id="xs-controllers-links-module-AppModule-54e43a4b71b2bcf2cf0050d93ae09ce08b59f7445eebd7da608d6967ad27c0140bfbee0ab966ae5051921b16437cf98dff97fb99c784c870335f96a7ee718d92"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                            <li class="link">
                                                <a href="controllers/ProductController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ProductController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-54e43a4b71b2bcf2cf0050d93ae09ce08b59f7445eebd7da608d6967ad27c0140bfbee0ab966ae5051921b16437cf98dff97fb99c784c870335f96a7ee718d92"' : 'data-bs-target="#xs-injectables-links-module-AppModule-54e43a4b71b2bcf2cf0050d93ae09ce08b59f7445eebd7da608d6967ad27c0140bfbee0ab966ae5051921b16437cf98dff97fb99c784c870335f96a7ee718d92"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-54e43a4b71b2bcf2cf0050d93ae09ce08b59f7445eebd7da608d6967ad27c0140bfbee0ab966ae5051921b16437cf98dff97fb99c784c870335f96a7ee718d92"' :
                                        'id="xs-injectables-links-module-AppModule-54e43a4b71b2bcf2cf0050d93ae09ce08b59f7445eebd7da608d6967ad27c0140bfbee0ab966ae5051921b16437cf98dff97fb99c784c870335f96a7ee718d92"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-32d1a6178b5992b7716e5b235b66fa97d4faca74732a2e9bcad3c062de75df93ade0598981b34252aaa98b8833b5ae2846eb5dfc45015d4262bd05c5548a60a6"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-32d1a6178b5992b7716e5b235b66fa97d4faca74732a2e9bcad3c062de75df93ade0598981b34252aaa98b8833b5ae2846eb5dfc45015d4262bd05c5548a60a6"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-32d1a6178b5992b7716e5b235b66fa97d4faca74732a2e9bcad3c062de75df93ade0598981b34252aaa98b8833b5ae2846eb5dfc45015d4262bd05c5548a60a6"' :
                                            'id="xs-controllers-links-module-UsersModule-32d1a6178b5992b7716e5b235b66fa97d4faca74732a2e9bcad3c062de75df93ade0598981b34252aaa98b8833b5ae2846eb5dfc45015d4262bd05c5548a60a6"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-32d1a6178b5992b7716e5b235b66fa97d4faca74732a2e9bcad3c062de75df93ade0598981b34252aaa98b8833b5ae2846eb5dfc45015d4262bd05c5548a60a6"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-32d1a6178b5992b7716e5b235b66fa97d4faca74732a2e9bcad3c062de75df93ade0598981b34252aaa98b8833b5ae2846eb5dfc45015d4262bd05c5548a60a6"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-32d1a6178b5992b7716e5b235b66fa97d4faca74732a2e9bcad3c062de75df93ade0598981b34252aaa98b8833b5ae2846eb5dfc45015d4262bd05c5548a60a6"' :
                                        'id="xs-injectables-links-module-UsersModule-32d1a6178b5992b7716e5b235b66fa97d4faca74732a2e9bcad3c062de75df93ade0598981b34252aaa98b8833b5ae2846eb5dfc45015d4262bd05c5548a60a6"' }>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CreateProductDto.html" data-type="entity-link" >CreateProductDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});