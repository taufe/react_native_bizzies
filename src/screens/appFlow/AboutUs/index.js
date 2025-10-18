import { View, Text } from 'react-native'
import React from 'react'
import { Headers, Icons, ScrollViews, Spacers, Texts, Wrappers } from '../../../components'
import styles from './styles'
import { height, width } from 'react-native-dimension'

const AboutUs = ({ route, navigation }) => {
    const { screen } = route.params ?? ''
    return (
        <Wrappers.Main>
            <ScrollViews.KeyboardAvoiding>
                <Wrappers.Component>
                    <Spacers.Base />
                    {
                        screen == 'PrivacyPolicy' ? (
                            <>
                                <Headers.Primary title={'PRIVACY POLICY'} />
                                <Spacers.Base />
                                <Texts.Medium style={styles.description}>
                                    Welcome to the BizzieFit iOS or Android mobile application (our “APP”). This Privacy Policy applies to you and Quickimpact Inc, irrespective of your country of residence or location.{'\n'}{'\n'}
                                    This Policy describes our privacy practices in plain language, keeping legal and technical jargon to a minimum to make sure you understand the information we collect, why we collect it, how it is used and your choices regarding your information.
                                    This Privacy Policy sits in line with the Florida Information Protection Act (“FIPA”) and the EU`s General Data Protection Regulation (GDPR).{'\n'}{'\n'}
                                    <Texts.Medium style={styles.title}>General Information</Texts.Medium>{'\n'}{'\n'}
                                    What is personal data?
                                    Personal Data is information by which you can be directly or indirectly identified (hereinafter “data”). This generally includes information such as your name, address, email address and telephone number; however, it may also include other information such as your IP address, Online identifiers or preferences and interests.
                                    What is special category data?
                                    Special category data is personal data that needs more protection because it is sensitive. This includes personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, genetic data, biometric data. As well as data concerning health. In order to lawfully process special category data, it is necessary to consent to the processing.{'\n'}{'\n'}
                                    <Texts.Medium style={{ fontWeight: 'bold' }}>What is processing?</Texts.Medium>{'\n'}{'\n'}
                                    "Processing" means any operation or set of operations which is performed upon personal data, whether or not by automatic means. The term is broad and covers virtually any handling of data.
                                </Texts.Medium>
                            </>
                        ) : screen == 'TermsAndConditions' ? (
                            <>
                                <Headers.Primary title={'TermsAndConditions'} />
                                <Spacers.Base />
                                <Texts.Medium style={styles.description}>
                                    Welcome to BizzieFit our Android and iOS mobile application (hereinafter our “APP”). These Terms and Conditions (the “Terms”) constitute a legal agreement between you and Quickimpact Inc. (“Quickimpact”, “we”, “us”, or “our”) governing the use of our APP and our Services. We license use of our APP to you on the basis of these Terms. We do not sell our APP to you, and we remain the owner of our APP at all times.{'\n'}
                                </Texts.Medium>

                                <Texts.Medium style={styles.title}>1. Terms of use{'\n'}</Texts.Medium>
                                <Wrappers.Primary style={styles.subItems}>

                                    <Texts.Medium style={styles.description}>
                                        a. The provisions set out in these Terms govern your access to and your use of our APP and shall constitute a legally binding agreement between you and us.{'\n'}
                                        b. We may change such terms from time to time and shall notify you accordingly if we do. If you do not agree to such terms, you must not use our APP.{'\n'}
                                        c. Subject to you agreeing to abide by these Terms, we hereby grant to you a revocable, non-exclusive and non-transferable license to use our APP on these Terms.{'\n'}
                                        d. We reserve the right to change, modify, suspend, or discontinue any portion of the Services, our APP or any services, affiliated websites (including social media pages) and/or other software provided by us in connection with any of the foregoing at any time. You agree that access to or operation of any of the foregoing may from time to time be interrupted or encounter technical difficulties.{'\n'}
                                    </Texts.Medium>
                                </Wrappers.Primary>

                                <Texts.Medium style={styles.title}>2. Apple and Google Devices License Agreement{'\n'}</Texts.Medium>
                                <Wrappers.Primary style={styles.subItems}>
                                    <Texts.Medium style={styles.description}>
                                        The following terms apply when you use our APP obtained from either the Apple’s, or Google’s store (each an “App Distributor”) to access our APP:
                                        a. the License granted to you for our APP is limited to a non-transferable License to use our APP on a device that utilizes the Apple iOS or Google operating systems, as applicable, and in accordance with the usage rules set forth in the applicable App Distributor’s terms of service;
                                        b. we are responsible for providing any maintenance and support services with respect to the APP as specified in the terms and conditions of this License contained in this License Agreement or as otherwise required under applicable law, and you acknowledge that each App Distributor has no obligation whatsoever to furnish any maintenance and support services with respect to the APP.
                                        c. you must comply with applicable third-party terms of agreement when using the APP,
                                        d. you acknowledge and agree that the App Distributors are third-party beneficiaries of the terms and conditions in this License contained in this License Agreement, and that each App Distributor will have the right (and will be deemed to have accepted the right) to enforce the terms and conditions in this License contained in this License Agreement against you as a third-party beneficiary thereof.{'\n'}
                                    </Texts.Medium>
                                </Wrappers.Primary>
                                <Texts.Medium style={styles.title}>3. Payment Subscription{'\n'}</Texts.Medium>
                                <Wrappers.Primary style={styles.subItems}>
                                    <Texts.Medium style={styles.description}>
                                        a. Some Services may require payment of subscription fees (annually or monthly, as elected by you) and/or other ad-hoc or ancillary fees ( One Time Session Payments) before you can access or use them (“Fees”).{'\n'}
                                        b. If you purchase a recurring subscription from us, the subscription period for your Account shall be renewed automatically at the expiry of each subscription period, until terminated successfully. By purchasing the recurring subscription, you authorise us or our related corporations to automatically charge the Fees:{'\n'}
                                        c. upon the commencement of your first subscription period, upon expiration of any applicable trial period or at a date otherwise indicated by us; and{'\n'}
                                        d. on the renewal date of the subscription period thereafter, without any further action by you.{'\n'}
                                        e. Any Fees due in relation to your Account must be paid by their due date for payment, as notified to you. Failure to make timely payment of the Fees may result in the suspension or termination of your access to your Account and/or any of the Services.{'\n'}
                                        f. Our Fees may be amended from time to time at our discretion. We will provide you reasonably advanced written notice of any amendment of recurring Fees. Your continued use of a recurring subscription will constitute acceptance of the amended Fees.{'\n'}
                                        g. You shall be responsible for any applicable taxes (including any goods and services tax) under these Terms.{'\n'}
                                        h. All payments shall be made by using the payment methods specified by us from time to time. You acknowledge and agree that you are subject to the applicable user agreement of any third-party payment methods. We shall not be liable for any failure, disruption or error in connection with your chosen payment method. We reserve the right at any time to modify or discontinue, temporarily or permanently, any payment method without notice to you or giving any reason.{'\n'}
                                        i. We must receive payment in full no later than the day on which such payment is required to be paid in immediately available and freely transferable funds, without any restriction, condition, withholding, deduction, set-off or counterclaim whatsoever.{'\n'}
                                        j. Unless otherwise notified in writing by us, termination of your Account for any reason whatsoever shall not entitle you to any refund of the Fees. If you cancel your subscription, you may continue to access your Account until the expiry of the subscription period in which the cancellation occurred.{'\n'}
                                    </Texts.Medium>
                                </Wrappers.Primary>
                                <Texts.Medium style={styles.title}>4. Your provision of information{'\n'}</Texts.Medium>
                                <Wrappers.Primary style={styles.subItems}>
                                    <Texts.Medium style={styles.description}>
                                        When you provide information about yourself, you agree to:
                                        a. provide accurate and current information, and not to provide information that attempts to impersonate another individual; and
                                        maintain and promptly update such information to keep it accurate and current.
                                        b. If you provide any information about yourself that is untrue or inaccurate, or we have reasonable grounds to suspect that such information is untrue or inaccurate, we retain the right to suspend or decline to provide you with services on our APP, and/or refuse any or all current or future use of our APP or any portion thereof.{'\n'}
                                    </Texts.Medium>
                                </Wrappers.Primary>
                                <Texts.Medium style={styles.title}>5. Restrictions{'\n'}</Texts.Medium>

                                <Texts.Medium style={styles.description}>
                                    Except as expressly set out in this Agreement or as permitted by any applicable law, you undertake:
                                    not to reproduce, copy, modify, adapt, translate, publish, display, communicate, transmit, sell, exploit or use the whole or any part of any Service, our APP or any of the contents therein for any commercial or other purposes;
                                    not to disassemble, decompile, reverse-engineer or create derivative works based on the whole or any part of the source code of our APP nor attempt to do any such thing, or to reproduce, display or otherwise provide access to the Services, our APP or any of the contents therein, including but not limited to framing, mirroring, linking, spidering, scraping or any other technological means;
                                    not to provide or otherwise make available our APP in whole or in part (including but not limited to program listings, object and source program listings, object code and source code), in any form to any person without prior written consent from us;
                                    to include our copyright notice on all entire and partial copies you make of our APP on any medium;
                                    to comply with all applicable technology control or export laws and regulations; and
                                    not to disrupt, disable, or otherwise impair the proper working of the Services, our APP or our servers, such as through hacking, cyber-attacks (including but not limited to denial-of-service attacks), tampering or reprogramming.{'\n'}
                                </Texts.Medium>

                                <Texts.Medium style={styles.title}>6. Intellectual Property Rights{'\n'}</Texts.Medium>

                                <Texts.Medium style={styles.description}>
                                    You acknowledge that all intellectual property rights in our APP anywhere in the world belong to us, that rights in our APP are licensed (not sold) to you, and that you have no rights in, or to, our APP other than the right to use them in accordance with these Terms.
                                    Any intellectual property rights in content uploaded by you to our APP shall continue to belong to you or their respective owners. You agree that you grant us a royalty-free and non-exclusive license to use, reproduce, publish, and display such intellectual property rights for the purposes of performing the Services, promotional purposes, internal administrative purposes and any other purposes set out in these Terms, including for the purpose of improving the Services and our responses to users of the APP.
                                    If you download any content on our APP in breach of this Agreement, your right to use our APP will cease immediately and you must, at our option, return or destroy any copies of the materials you have made.{'\n'}
                                </Texts.Medium>

                                <Texts.Medium style={styles.title}>7. Warranties{'\n'}</Texts.Medium>

                                <Texts.Medium style={styles.description}>
                                    While we make all efforts to maintain the accuracy of the information on our APP, we provide the Services, APP and all Related Content on an “as is” and “as available” basis, unless otherwise specified in writing. We make no representations or warranties of any kind, express or implied, as to the operation of any of the foregoing, unless otherwise specified in writing.
                                    To the full extent permissible by law, we disclaim all warranties, express or implied, relating to our APP or any Services, including but not limited to implied warranties of merchantability and fitness for a particular purpose. We do not warrant that the Services, our APP, the Related Content, or electronic communications sent by us are free of viruses or other harmful components.{'\n'}
                                </Texts.Medium>

                                <Texts.Medium style={styles.title}>8. Limitation of Liability{'\n'}</Texts.Medium>

                                <Texts.Medium style={styles.description}>
                                    We are not liable for the completeness, accuracy or correctness of any information uploaded on our APP and any Related Content. You expressly agree that your use of the Services and our APP, is at your sole risk.
                                    You agree not to use the Services, our APP and the Related Content for any re-sale purposes, and we have no liability to you, whether in contract, tort (including negligence), breach of statutory duty, or otherwise, arising under or in connection with these Terms (including but not limited to the use of, or inability to use, the Services, our APP or any other website or software) for:
                                    loss of profits, sales, business, or revenue;
                                    business interruption;
                                    loss of anticipated savings;
                                    loss or corruption of data or information;
                                    loss of business opportunity, goodwill or reputation; or
                                    any other indirect or consequential loss or damage.
                                    Nothing in these Terms shall limit or exclude our liability for:
                                    death or personal injury resulting from our negligence;
                                    fraud; and/or
                                    any other matter in respect of which we are prohibited under applicable law from limiting or excluding our liability.
                                    Our APP is not intended to serve a record-keeping function and we shall not be liable for any loss of data or content.
                                    These Terms set out the full extent of our obligations and liabilities in respect of the supply of the Services and our APP. Except as expressly stated in these Terms, there are no conditions, warranties, representations, or other terms, express or implied, that are binding on us. Any condition, warranty, representation, or other term concerning the supply of the Services and our APP which might otherwise be implied into, or incorporated in, these Terms whether by statute, common law or otherwise, is excluded to the fullest extent permitted by law.
                                    We are not responsible for any fraud or harm that you might suffer from engaging/meeting with other people.
                                    We will be not held responsible for any delay or failure to perform or comply with our obligations under these terms and conditions when the delay or failure arises from any cause which is beyond our reasonable control.{'\n'}
                                </Texts.Medium>

                                <Texts.Medium style={styles.title}>9. Indemnity{'\n'}</Texts.Medium>
                                <Texts.Medium style={styles.description}>
                                    You agree to indemnify and hold us, our related corporations, and our respective directors, officers, employees, agents and representatives, independent contractors, licensees, successors and assigns harmless from and against all claims, losses, expenses, damages and costs (including but not limited to direct, incidental, consequential, exemplary and indirect damages), and reasonable legal fees, resulting from or arising out of your act, default or omission, whether in your use of our APP, Services, and/or any websites or software in relation thereto or otherwise, and whether in respect of your breach of these Terms or any laws or regulations or otherwise.{'\n'}
                                </Texts.Medium>

                                <Texts.Medium style={styles.title}>10. Other Important Terms{'\n'}</Texts.Medium>
                                <Wrappers.Primary style={styles.subItems}>
                                    <Texts.Medium style={styles.description}>
                                        a. We may transfer our rights and obligations under these Terms to another organization, but this will not affect your rights or obligations under these Terms.{'\n'}
                                        b. You may only transfer your rights or your obligations under these Terms to another person if we agree in writing.{'\n'}
                                        c. No joint venture, partnership or agency or employment relationship has arisen by reason of these Terms.{'\n'}
                                        d. These Terms and any document expressly referred to in it constitutes the entire agreement between us regarding their subject matter, and supersedes and extinguishes all previous agreements, promises, assurances, warranties, representations, and understandings between us, whether written or oral, relating to that subject matter.{'\n'}
                                        e. If we fail to insist that you perform any of your obligations under these Terms, or if we do not enforce our rights against you, or if we delay in doing so, that will not mean that we have waived our rights against you and will not mean that you do not have to comply with those obligations. If we do waive a default by you, we will only do so in writing, and that will not mean that we will automatically waive any later default by you.{'\n'}
                                        f. Each of the conditions of these Terms operates separately. If any court or competent authority decides that any of them are unlawful or unenforceable, the remaining conditions will remain in full force and effect.{'\n'}
                                        g. These Terms, its subject matter and its formation, and any other disputes or claims in connection therewith, are governed by the law of the State of Florida. In the event of any such disputes or claims in connection with these Terms, you agree to first engage in good faith discussions with us to resolve such dispute or claim. If such dispute or claim is not resolved within sixty (60) days, we both irrevocably submit to the exclusive jurisdiction of the courts of Florida.{'\n'}
                                    </Texts.Medium>
                                </Wrappers.Primary>
                            </>
                        ) : (
                            <>
                                <Headers.Primary title={'ABOUT US'} />
                                <Spacers.Base />
                                <Texts.Medium style={styles.description}>
                                    Lorem ipsum dolor sit amet consectetur. Aenean molestie platea iaculis rhoncus egestas mattis. Lectus interdum sed nec nunc leo ante netus. Ultrices tortor enim mi mollis ac tellus. Magna penatibus nulla vulputate non molestie arcu nunc. Varius sollicitudin aliquet at vitae egestas ullamcorper sit non sagittis. Orci odio velit pellentesque morbi. Suspendisse eget fusce et ut elit sit. Diam rhoncus sit sed imperdiet tellus
                                    Lorem ipsum dolor sit amet consectetur. Aenean molestie platea iaculis rhoncus egestas mattis. Lectus interdum sed nec nunc leo ante netus. Ultrices tortor enim mi mollis ac tellus. Magna penatibus nulla vulputate non molestie arcu nunc. Varius sollicitudin aliquet at vitae egestas ullamcorper sit non sagittis. Orci odio velit pellentesque morbi. Suspendisse eget fusce et ut elit sit. Diam rhoncus sit sed imperdiet tellus. {'\n'}Lorem ipsum dolor sit amet consectetur. Aenean molestie platea iaculis rhoncus egestas mattis. Lectus interdum sed nec nunc leo ante netus. Ultrices tortor enim mi mollis ac tellus. Magna penatibus nulla vulputate non molestie arcu nunc. Varius sollicitudin aliquet at vitae egestas ullamcorper sit non sagittis. Orci odio velit.
                                </Texts.Medium>


                            </>
                        )}


                </Wrappers.Component>
                <Spacers.Spacer height={height(4)} />
                <Icons.WithText containerStyle={styles.helpContainer} text={'Help'} textStyle={styles.help} />
            </ScrollViews.KeyboardAvoiding>
        </Wrappers.Main >
    )
}

export default AboutUs